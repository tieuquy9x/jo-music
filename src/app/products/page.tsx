"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import pianosData from "../../data/pianos.json";

const categories = ["Tất cả", "Grand Piano", "Upright Piano", "Digital Piano"];

const getBadgeColor = (category: string) => {
  switch (category) {
    case "Grand Piano":
      return "bg-amber-100 text-amber-700 border-amber-200";
    case "Upright Piano":
      return "bg-emerald-100 text-emerald-700 border-emerald-200";
    case "Digital Piano":
      return "bg-sky-100 text-sky-700 border-sky-200";
    default:
      return "bg-slate-100 text-slate-700 border-slate-200";
  }
};

export default function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState("Tất cả");

  const filteredPianos = activeCategory === "Tất cả" ? pianosData : pianosData.filter((piano) => piano.category === activeCategory);

  return (
    <main className="pt-40 pb-28 px-6 min-h-screen bg-stone-50">
      <div className="max-w-7xl mx-auto">
        {/* Header Trang Sản Phẩm */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-serif text-indigo-950 mb-6 font-bold">
            Kiệt Tác <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-orange-400">Âm Thanh</span>
          </h1>
          <p className="text-slate-600 max-w-2xl mx-auto font-light text-lg">Khám phá bộ sưu tập những nhạc cụ đẳng cấp nhất, được tinh tuyển dành riêng cho những tâm hồn yêu nghệ thuật.</p>
        </motion.div>

        {/* Bộ Lọc (Filters) */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="flex flex-wrap justify-center gap-4 mb-16">
          {categories.map((cat) => (
            <button key={cat} onClick={() => setActiveCategory(cat)} className={`px-8 py-3 rounded-full border-2 transition-all duration-300 text-sm font-medium tracking-wide shadow-sm hover:shadow-md ${activeCategory === cat ? "bg-indigo-950 text-white border-indigo-950 scale-105" : "bg-white text-slate-600 border-slate-200 hover:border-indigo-300 hover:text-indigo-600"}`}>
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Lưới Sản Phẩm với Hiệu ứng Layout Animation */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          <AnimatePresence>
            {filteredPianos.map((piano) => (
              <motion.div
                key={piano.id}
                layout // Tự động trượt mượt mà khi đổi vị trí
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="bg-white rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-2xl transition-shadow duration-500 group border border-slate-100 flex flex-col"
              >
                <div className="w-full h-64 bg-slate-50 rounded-2xl mb-6 overflow-hidden relative">
                  <Image src={piano.image} alt={piano.name} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute top-4 left-4">
                    <span className={`px-4 py-1.5 rounded-full text-xs font-semibold border backdrop-blur-md bg-opacity-90 shadow-sm ${getBadgeColor(piano.category)}`}>{piano.category}</span>
                  </div>
                </div>

                <div className="flex flex-col flex-grow px-2">
                  <h3 className="text-2xl font-serif font-bold text-indigo-950 mb-3 group-hover:text-indigo-600 transition-colors">{piano.name}</h3>
                  <div className="mt-auto pt-6 flex justify-between items-center border-t border-slate-100">
                    <span className="text-amber-600 font-bold text-lg">{piano.price}</span>
                    <Link href={`/products/${piano.id}`} className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300">
                      →
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </main>
  );
}
