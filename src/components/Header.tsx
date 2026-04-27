"use client";

import React, { useState } from "react";
import Link from "next/link";

const menuItems = [
  { name: "Trang chủ", path: "/" },
  { name: "Sản phẩm", path: "/products" },
  { name: "Học đàn", path: "/courses" },
  { name: "Liên hệ", path: "/contact" },
];

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    // Nền trắng mờ (white/90), chữ mặc định màu xanh Navy đậm (indigo-950)
    <header className="fixed top-0 left-0 w-full bg-white/90 backdrop-blur-md z-50 border-b border-slate-200 shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo - Đã đổi sang màu text-indigo-950 để nổi bật trên nền trắng */}
        <Link href="/" className="text-2xl md:text-3xl font-serif font-bold tracking-wide text-indigo-950 hover:text-indigo-600 transition-colors uppercase">
          JO Music
        </Link>

        {/* Menu cho Máy tính */}
        <nav className="hidden md:block">
          <ul className="flex items-center gap-10">
            {menuItems.map((item) => (
              <li key={item.name}>
                {/* Text slate-600 là màu xám đậm, hover sẽ ra màu xanh */}
                <Link href={item.path} className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors duration-300 uppercase tracking-wider">
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Nút Mobile Hamburger (Màu tối để dễ thấy) */}
        <button className="md:hidden p-2 text-slate-800 focus:outline-none" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? (
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Menu Mobile */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white border-b border-slate-200 shadow-xl py-4 px-6 flex flex-col gap-4">
          {menuItems.map((item) => (
            <Link key={item.name} href={item.path} onClick={() => setIsMobileMenuOpen(false)} className="block text-lg font-medium text-slate-700 hover:text-indigo-600 py-2 border-b border-slate-50 last:border-0">
              {item.name}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
