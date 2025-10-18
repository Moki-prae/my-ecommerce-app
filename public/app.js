(function () {
  'use strict';
  console.log('public/app.js loaded');

  function onReady() {
    console.log('DOM ready (handler running)');

    const openShopping = document.querySelector('.shopping-icon-wrapper');
    const closeShopping = document.querySelector('.closeShopping');
    const listCard = document.querySelector('.listCard'); // cart list UI (optional)
    const body = document.body;
    const totalEl = document.querySelector('.total');
    const quantityEl = document.querySelector('.quantity');

    // state
    let products = [];
    let cartQuantity = 0;
    let cartTotal = 0;

    function updateQuantityAndTotal() {
      if (quantityEl) quantityEl.textContent = String(cartQuantity);
      if (totalEl) totalEl.textContent = `$${(cartTotal || 0).toFixed(2)}`;

      // toggle a class on the shopping icon wrapper so CSS can change color
      const shoppingIconWrapper = document.querySelector('.shopping-icon-wrapper');
      shoppingIconWrapper?.classList.toggle('has-items', cartQuantity > 0);

      // optional: swap image file instead of CSS
      // const iconImg = shoppingIconWrapper?.querySelector('img');
      // if (iconImg) iconImg.src = cartQuantity > 0 ? '/icons/cart-yellow.png' : '/icons/cart-dark.png';
    }

    async function loadProductsFromAPI() {
      try {
        const res = await fetch('https://fakestoreapi.com/products');
        if (!res.ok) throw new Error('fetch failed ' + res.status);
        products = await res.json();
        console.log('products loaded (api):', products.length);
      } catch (err) {
        console.warn('fetch products failed', err);
        products = []; // fallback to DOM parsing below
      }
    }

    // read products from DOM (data-*), fallback when API empty
    function loadProductsFromDOM() {
      const els = Array.from(document.querySelectorAll('.product-item'));
      if (els.length === 0) return [];
      return els.map((el, idx) => ({
        id: Number(el.dataset.productId ?? idx),
        title: el.dataset.productTitle ?? (el.querySelector('.title')?.textContent || `Product ${idx}`),
        price: Number(el.dataset.productPrice ?? (el.querySelector('.price')?.textContent?.replace(/[^0-9.]/g, '') || 0)),
        image: el.dataset.productImage ?? (el.querySelector('img')?.getAttribute('src') || '')
      }));
    }

    function findProduct(keyOrId) {
      if (!products || products.length === 0) return null;
      const n = Number(keyOrId);
      const byId = products.find(p => p.id === n);
      if (byId) return byId;
      if (!Number.isNaN(n) && products[n]) return products[n];
      return null;
    }

    function buildProductFromElement(el) {
      if (!el) return null;
      const pid = el.dataset?.productId ? Number(el.dataset.productId) : undefined;
      const title = el.dataset?.productTitle ?? el.querySelector('.title')?.textContent?.trim() ?? 'Item';
      const priceAttr = el.dataset?.productPrice ?? el.querySelector('.price')?.textContent;
      const price = priceAttr ? Number(String(priceAttr).replace(/[^0-9.]/g, '')) : 0;
      const image = el.dataset?.productImage ?? el.querySelector('img')?.getAttribute('src') ?? '';
      return { id: pid ?? Date.now(), title, price, image };
    }

    // global addToCard (for inline onclick fallback)
    window.addToCard = function (indexOrId) {
      let product = findProduct(indexOrId);
      if (!product) {
        const el = document.querySelector(`[data-product-id="${indexOrId}"]`) || document.querySelector('.product-item[data-product-id]') || null;
        product = buildProductFromElement(el);
      }
      if (!product) {
        console.warn('addToCard: product not found', indexOrId);
        return;
      }
      cartQuantity += 1;
      cartTotal += Number(product.price) || 0;
      updateQuantityAndTotal();
      console.log('Added to cart:', product.title || product.name, 'qty:', cartQuantity, 'total:', cartTotal);

      if (listCard) {
        const li = document.createElement('li');
        li.className = 'cart-item';
        li.innerHTML = `
          <img src="${product.image}" alt="${product.title}" />
          <span class="cart-title">${product.title}</span>
          <span class="cart-price">$${Number(product.price).toFixed(2)}</span>
        `;
        listCard.appendChild(li);
      }
    };

    // Event delegation: จับการคลิกปุ่ม add-to-cart
    document.addEventListener('click', (e) => {
      const btn = e.target instanceof Element ? e.target.closest('.add-to-cart') : null;
      if (!btn) return;

      // หา product-item รอบๆ เพื่อส่ง index/id ตามที่โค้ดต้องการ
      const productItem = btn.closest('.product-item');
      const idAttr = productItem?.dataset?.productId;
      if (typeof idAttr !== 'undefined') {
        window.addToCard(Number(idAttr));
      } else {
        const all = Array.from(document.querySelectorAll('.product-item'));
        const idx = productItem ? all.indexOf(productItem) : -1;
        if (idx >= 0) window.addToCard(idx);
      }

      // VISUAL: สลับ class เพื่อเปลี่ยนสีปุ่มเป็นเหลืองแบบชั่วคราว/animation
      btn.classList.add('added');
      btn.setAttribute('aria-pressed', 'true');
      // ป้องกันการกดซ้ำสั้นๆ
      const prevDisabled = btn.disabled;
      btn.disabled = true;
      setTimeout(() => {
        btn.classList.remove('added');
        btn.setAttribute('aria-pressed', 'false');
        btn.disabled = prevDisabled;
      }, 800); // เวลาแสดงสี (ms) ปรับได้
    });

    // image "pop" on click
    document.addEventListener('click', (e) => {
      if (!(e.target instanceof Element)) return;
      // ถ้าคลิกที่ภาพภายใน .product-item
      const img = e.target.tagName === 'IMG' && e.target.closest('.product-item') ? e.target : null;
      if (!img) return;
      img.classList.add('clicked');
      // เอาคลาสออกหลังแอนิเมชัน (ปรับเวลาได้)
      setTimeout(() => img.classList.remove('clicked'), 200);
    });

    // open/close cart UI
    openShopping?.addEventListener('click', () => body?.classList.add('active'));
    closeShopping?.addEventListener('click', () => body?.classList.remove('active'));

    // init: try API then DOM fallback
    (async () => {
      await loadProductsFromAPI();
      if (!products || products.length === 0) {
        products = loadProductsFromDOM();
        console.log('products loaded (dom):', products.length);
      }
      cartQuantity = 0;
      cartTotal = 0;
      updateQuantityAndTotal();
    })();
  } // end onReady

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', onReady);
  } else {
    onReady();
  }
})();