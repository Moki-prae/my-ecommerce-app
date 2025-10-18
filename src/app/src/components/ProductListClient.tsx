// src/components/ProductListClient.tsx

'use client'; // 📌 สำคัญมาก: เพื่อให้ใช้ State, Effect, และ DOM ได้

import React, { useEffect, useState } from 'react';

// กำหนด Type
interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
}

export default function ProductListClient() {
  // 🚀 STATE: สำหรับสินค้าที่แสดงและ Cart Logic
  const [products, setProducts] = useState<Product[]>([]);
  
  // 📌 Logic การจัดการ Cart: ตอนนี้เราจะไม่ใช้ document.querySelector แล้ว
  // แต่จะใช้ State ใน React ควบคุมแทน
  const [isCartOpen, setIsCartOpen] = useState(false); 
  const [cartItems, setCartItems] = useState<Product[]>([]);

  useEffect(() => {
    // 1. Logic ดึงข้อมูล (จาก Fakestore API)
    async function fetchData() {
      try {
        const res = await fetch('https://fakestoreapi.com/products');
        const data: Product[] = await res.json();
        setProducts(data);
      } catch (err) {
        console.error('API Error:', err);
      }
    }
    fetchData();
    
    // 2. Logic เปิด/ปิด Cart (ใช้ DOM API แบบดั้งเดิมใน useEffect ก็ได้)
    // ถ้าต้องการใช้ DOM API เหมือน app.js เป๊ะๆ (แต่แนะนำให้ใช้ State)
    /*
    const openShopping = document.querySelector('.shopping');
    const closeShopping = document.querySelector('.closeShopping');
    const body = document.querySelector('body');
    
    if (openShopping && body) {
        // Event Listener สำหรับเปิด Cart (เชื่อมกับ class 'shopping' ใน page.tsx)
        const openHandler = () => { body.classList.add('active'); };
        openShopping.addEventListener('click', openHandler);

        return () => {
          openShopping.removeEventListener('click', openHandler);
        };
    }
    */
  }, []);

  // 📌 HANDLER: ฟังก์ชันเปิด/ปิด Cart (แบบ React)
  const handleCloseCart = () => {
    setIsCartOpen(false); 
    // ถ้าคุณใช้ Logic app.js แบบ DOM (บรรทัด 38-48) ให้ใช้โค้ด DOM ควบคุม body.classList.remove('active') แทน
  };
  
  // 📌 คำนวณ Class Active เพื่อควบคุม Cart Drawer
  const containerClass = `grid grid-cols-2 md:grid-cols-4 gap-6 ${isCartOpen ? 'active' : ''}`;


  // แสดงสินค้าทั้งหมด
  return (
    <>
        {/* Product Grid */}
        <div className={containerClass}> 
            {products.map((item) => (
                <div
                    key={item.id}
                    className="border p-4 rounded-lg shadow hover:shadow-lg transition"
                >
                    <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-40 object-contain mb-3"
                    />
                    <h2 className="text-sm font-semibold line-clamp-2">{item.title}</h2>
                    <p className="text-gray-500 text-sm">${item.price}</p>
                </div>
            ))}
        </div>
        
        {/* 🛒 CART DRAWER (Card) - นำ Cart Drawer มาไว้ใน Client Component นี้ */}
        <div className="card">
            {/* ... โค้ด HTML ของ Cart List ... */}
            
            <div className="checkout">
                {/* 📌 เชื่อมต่อปุ่มปิดกับ Handler */}
                <div className="closeShopping" onClick={handleCloseCart}> 
                    Close
                </div>
                {/* ... */}
            </div>
        </div>
    </>
  );
}