"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

const menuItems = [
  { name: "Trang chủ", path: "/" },
  { name: "Sản phẩm", path: "/products" },
  { name: "Học đàn", path: "/courses" },
  { name: "Liên hệ", path: "/contact" },
];

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full bg-white/80 backdrop-blur-md z-50 text-indigo-950 border-b border-slate-100 shadow-sm transition-all duration-300 py-3">
      {/* Giảm px-6 xuống px-4 trên mobile để có thêm không gian */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-2 flex items-center justify-between gap-2">
        {/* 1. Logo */}
        <Link href="/" className="text-xl md:text-3xl font-serif font-bold tracking-wide text-indigo-950 hover:text-indigo-600 transition-colors uppercase shrink-0">
          JO Music
        </Link>

        {/* 2. Hotline (Hiển thị trên MỌI THIẾT BỊ) */}
        {/* Đã gỡ bỏ class 'hidden', đổi padding và font chữ linh hoạt theo màn hình */}
        <div className="flex items-center gap-2 bg-indigo-50/80 px-3 md:px-5 py-1.5 md:py-2 rounded-full border border-indigo-100 shadow-inner hover:bg-indigo-100 transition-colors cursor-pointer group shrink-0">
          <div className="relative flex h-2 w-2 md:h-3 md:w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 md:h-3 md:w-3 bg-amber-500"></span>
          </div>
          <div className="text-xs md:text-sm font-medium text-slate-600">
            {/* Trên điện thoại giấu dòng chữ này, trên màn hình lớn (sm) trở lên mới hiện */}
            <span className="hidden sm:inline">Tư vấn miễn phí: </span>
            <span className="font-bold text-indigo-950 group-hover:text-indigo-600 transition-colors tracking-wide">0909 123 456</span>
          </div>
        </div>

        {/* 3. Menu Desktop */}
        <nav className="hidden md:block">
          <ul className="flex items-center gap-10">
            {menuItems.map((item) => (
              <li key={item.name}>
                <Link href={item.path} className="text-sm font-medium text-slate-700 hover:text-indigo-600 transition-colors duration-300 uppercase tracking-wider relative group">
                  {item.name}
                  <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-amber-400 transition-all duration-300 group-hover:w-full"></span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* 4. Nút Hamburger Mobile */}
        <button className="md:hidden p-1.5 text-slate-800 focus:outline-none z-50 shrink-0" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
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

      {/* Menu Mobile Dropdown */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.3 }} className="md:hidden absolute top-full left-0 w-full bg-white border-b border-slate-100 shadow-xl py-6 px-8 flex flex-col gap-6 z-40">
            {menuItems.map((item) => (
              <Link key={item.name} href={item.path} onClick={() => setIsMobileMenuOpen(false)} className="block text-xl font-medium text-slate-800 hover:text-indigo-600 py-2 border-b border-slate-50 last:border-0">
                {item.name}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
