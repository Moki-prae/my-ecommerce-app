// src/app/page.tsx

import React from 'react';
import Script from 'next/script';

// กำหนด Interface/Type สำหรับโครงสร้างข้อมูลสินค้าเพื่อใช้กับ TypeScript
interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}



// 1. ฟังก์ชันดึงข้อมูล (จะรันที่ฝั่ง Server)
async function getProducts(): Promise<Product[]> {
  try {
    const res = await fetch('https://fakestoreapi.com/products');
    if (!res.ok) {
      throw new Error(`Failed to fetch products: ${res.status}`);
    }
    // Next.js จะแคชข้อมูลนี้โดยอัตโนมัติ 
    return res.json();
  } catch (error) {
    console.error('API Fetch Error:', error);
    return []; 
  }
}


// 2. Main Page Component (เป็น Server Component)
export default async function BrowseAllProductsPage() {
  const products = await getProducts(); 

  // 3. จัดการกรณีที่ดึงข้อมูลไม่ได้
  if (products.length === 0) {
    return (
      <div className="flex justify-center items-center h-screen bg-gray-50">
        <h1 className="text-2xl font-semibold text-red-600">
          ไม่สามารถโหลดข้อมูลสินค้าได้ โปรดลองอีกครั้ง
        </h1>
      </div>
    );
  }

  return (

    // Responsive: กำหนด Layout หลัก และใช้พื้นหลังสีครีม (Luxury Base)
    <main className="container mx-auto px-4 py-8 bg-stone-50"> 



      {/* โหลด public/app.js หลัง hydration */}
      <Script src="/app.js" strategy="afterInteractive" />


      <h1 className="text-5xl font-serif font-extrabold text-gray-900 mb-10 tracking-wider">
        Best Sell in 2025
      </h1>

      {/* ========================================================= */}
      {/* 🚀 1. NEW SECTION: Promotion Banners (Shopee Style) */}
      {/* ========================================================= */}
      <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Hot Deals & Exclusive Codes!
          </h2>
          {/* Horizontal Scroll Container */}
          <div className="flex space-x-4 overflow-x-auto p-2 scrollbar-hide"> 
              
              {/* Banner 1: Gold Luxury Deal */}
              <div className="flex-shrink-0 w-72 h-32 bg-amber-500 text-gray-900 rounded-xl shadow-xl p-4 relative flex items-center justify-between transition hover:shadow-2xl">
                  <div>
                      <p className="text-sm font-semibold uppercase">Monthly Promo</p>
                      <h3 className="text-3xl font-extrabold">GOLD30</h3>
                      <p className="text-xs">30% off on all jewelry</p>
                  </div>
                  <span className="text-5xl">👑</span> 
              </div>
              
              {/* Banner 2: Cheerful Pink Discount */}
              <div className="flex-shrink-0 w-72 h-32 bg-pink-400 text-white rounded-xl shadow-xl p-4 relative flex items-center justify-between transition hover:shadow-2xl">
                  <div>
                      <p className="text-sm font-semibold uppercase">New Collection</p>
                      <h3 className="text-3xl font-extrabold">FREE SHIP</h3>
                      <p className="text-xs">Free express shipping this week</p>
                  </div>
                  <span className="text-5xl">🎁</span> 
              </div>
              
              {/* Banner 3: Deep Navy */}
              <div className="flex-shrink-0 w-72 h-32 bg-gray-900 text-white rounded-xl shadow-xl p-4 relative flex items-center justify-between transition hover:shadow-2xl">
                  <div>
                      <p className="text-sm font-semibold uppercase">Card Exclusive</p>
                      <h3 className="text-3xl font-extrabold">PAYNOW</h3>
                      <p className="text-xs">Extra 10% when paying with card</p>
                  </div>
                  <span className="text-5xl">💳</span> 
              </div>
          </div>
      </section>

      {/*//shopping cardสีชมพููููููููู//*/}
      
      <div className="container cart-container">
        <header className="shopping">
          <h1 className="cart-header">Your Shopping Cart</h1>
          <div className="shopping-icon-wrapper">
            <img
              src="/picture/shoppingcart.png" 
              alt="shopping cart icon"
              className="cart-icon w-10 h-10 object-contain" 
            />
            <span className="quantity shopping-span">0</span>
          </div>
          
        </header>

        <div className="list"></div>
      </div>




      <div className="card">
        <h1>Card</h1>
        <ul className="listCard"></ul>
        <div className="checkOut">
          <div className="total">0</div>
          <div className="closeShopping">Close</div>
        </div>
      </div>




      {/* ========================================================= */}
      {/* 🚀 2. UPDATED SECTION: Product Grid (Whimsical Luxury Style) */}
      {/* ========================================================= */}
      
      {/* Grid: เปลี่ยนเป็น 5 คอลัมน์บนจอใหญ่ และลบเงาออกจาก Card */}
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
        {products.map((product) => (
          <div
            key={product.id}
            className="product-item bg-white border border-gray-200 rounded-xl shadow-none hover:shadow-lg transition-all duration-300 overflow-hidden flex flex-col cursor-pointer group relative"
            data-product-id={product.id}
            data-product-title={product.title}
            data-product-price={product.price}
            data-product-image={product.image}
          >
            {/* ป้ายลดราคา (Cheeky Badge) - เพิ่มเองตามเงื่อนไข เช่น ถ้าเรตติ้งสูงกว่า 4.5 */}
            {product.rating.rate > 4.5 && (
                <div className="absolute top-3 left-3 bg-pink-400 text-white text-xs font-bold rounded-full w-14 h-14 flex items-center justify-center z-10 shadow-md transform -rotate-12">
                    BEST!
                </div>
            )}

            {/* Image Section */}
            <div className="h-56 flex justify-center items-center p-6 bg-white">
              <img 
                src={product.image} 
                alt={product.title} 
                className="max-h-full max-w-full object-contain transform group-hover:scale-105 transition duration-300 ease-in-out"
              />
            </div>
            
            {/* Details Section - ปรับเป็น Right-Alignment และเน้น Gold Accent */}
            <div className="p-5 flex flex-col flex-grow border-t bg-stone-50 text-right">
              
              {/* Title (Truncated) */}
              <h2 className="text-lg font-semibold text-gray-900 mb-2 h-12 overflow-hidden">
                {product.title}
              </h2>
              
              {/* Category */}
              <p className="text-xs text-gray-500 font-medium mb-1 uppercase tracking-wider">
                {product.category}
              </p>
              
              {/* Rating */}
              <p className="text-sm text-gray-600 mb-3">
                <span className="text-amber-500">⭐ {product.rating.rate}</span> ({product.rating.count})
              </p>
              
              {/* Price - Luxury Look (สีดำเข้ม, ขนาดใหญ่) */}
              <p className="text-3xl font-extrabold text-gray-900 mt-auto">
                ${product.price.toFixed(2)}
              </p>
            </div>
            
            {/* Button Section (CTA) - ปุ่มสีเข้มสไตล์ Luxury */}
            <div className="p-4 bg-white">
              <button
                className="add-to-cart w-full bg-gray-900 text-white py-2.5 rounded-lg font-bold text-sm hover:bg-amber-500 hover:text-gray-900 transition duration-150 shadow-md"
                type="button"
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}