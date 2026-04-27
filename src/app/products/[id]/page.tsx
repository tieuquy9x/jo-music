"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import pianosData from "../../../data/pianos.json";

const categories = ["Tất cả", "Grand Piano", "Upright Piano", "Digital Piano"];

export default function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState("Tất cả");

  const filteredPianos = activeCategory === "Tất cả" ? pianosData : pianosData.filter((piano) => piano.category === activeCategory);

  return (
    // Sử dụng bg-neutral-950 để ép nền đen toàn trang, padding top (pt-40) để không bị lẹm vào Header
    <div className="pt-40 pb-28 px-6 max-w-7xl mx-auto min-h-screen bg-neutral-950">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-serif text-stone-100 mb-6 tracking-wide">Khám Phá Kiệt Tác</h1>
        <p className="text-stone-400 max-w-2xl mx-auto font-light text-lg">Những cây đàn piano được tinh tuyển kỹ lưỡng, mang đến âm thanh hoàn mỹ và vẻ đẹp vượt thời gian.</p>
      </div>

      {/* Bộ Lọc (Filter) - Thiết kế lại sang trọng hơn */}
      <div className="flex flex-wrap justify-center gap-4 mb-20">
        {categories.map((cat) => (
          <button key={cat} onClick={() => setActiveCategory(cat)} className={`px-8 py-3 rounded-full border transition-all duration-300 text-sm tracking-wide ${activeCategory === cat ? "bg-stone-100 text-neutral-950 border-stone-100 font-medium" : "bg-transparent text-stone-400 border-neutral-700 hover:border-stone-300 hover:text-stone-200"}`}>
            {cat}
          </button>
        ))}
      </div>

      {/* Lưới Sản phẩm - Bố cục mở, không viền, hình ảnh tự động căn chỉnh (fill) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-12 gap-y-16">
        {filteredPianos.map((piano) => (
          <div key={piano.id} className="group flex flex-col cursor-pointer">
            {/* Khung chứa ảnh - Đã fix lỗi tỷ lệ khung hình với aspect-[4/3] */}
            <div className="w-full bg-neutral-900 rounded-2xl mb-6 overflow-hidden relative aspect-[4/3] shadow-lg">
              <Image
                src={piano.image}
                alt={piano.name}
                fill // Thay width/height bằng fill để ảnh luôn bung vừa khung
                className="object-cover group-hover:scale-110 transition-transform duration-700 opacity-90 group-hover:opacity-100"
              />
            </div>

            {/* Thông tin sản phẩm */}
            <div className="flex flex-col flex-grow px-2">
              <span className="text-stone-500 font-light text-xs uppercase tracking-widest mb-2">{piano.category}</span>
              <h3 className="text-2xl font-serif font-medium text-stone-100 mb-4">{piano.name}</h3>

              {/* Nút bấm được thiết kế lại thành dạng Text Link có mũi tên */}
              <div className="mt-auto pt-4 flex justify-between items-center border-t border-neutral-800">
                <span className="text-stone-400 font-light text-sm">{piano.price}</span>
                <Link href={`/products/${piano.id}`} className="text-sm font-medium text-stone-100 uppercase tracking-wider hover:text-stone-400 transition-colors flex items-center gap-2">
                  Chi tiết <span className="text-lg">→</span>
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
