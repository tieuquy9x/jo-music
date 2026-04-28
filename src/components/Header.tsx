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
    <header className="fixed top-0 left-0 w-full bg-white/90 backdrop-blur-md z-50 border-b border-slate-200 shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* 1. Logo (Bên trái) */}
        <Link href="/" className="text-2xl md:text-3xl font-serif font-bold tracking-wide text-indigo-950 hover:text-indigo-600 transition-colors uppercase">
          JO Music
        </Link>

        {/* 2. KHU VỰC MỚI: Hotline nhấp nháy (Ở giữa) - Ẩn trên điện thoại để không bị tràn màn hình */}
        <div className="hidden lg:flex items-center gap-3 bg-indigo-50/80 px-5 py-2 rounded-full border border-indigo-100 shadow-inner hover:bg-indigo-100 transition-colors cursor-pointer group">
          {/* Hiệu ứng chấm tròn nhấp nháy (Pulse effect) bằng Tailwind CSS */}
          <div className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-500"></span>
          </div>

          {/* Chữ Hotline */}
          <div className="text-sm font-medium text-slate-600">
            Tư vấn miễn phí: <span className="font-bold text-indigo-950 group-hover:text-indigo-600 transition-colors tracking-wide">0909 123 456</span>
          </div>
        </div>

        {/* 3. Menu (Bên phải) */}
        <nav className="hidden md:block">
          <ul className="flex items-center gap-10">
            {menuItems.map((item) => (
              <li key={item.name}>
                <Link href={item.path} className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors duration-300 uppercase tracking-wider">
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Nút Mobile Hamburger (Chỉ hiện trên điện thoại) */}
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
