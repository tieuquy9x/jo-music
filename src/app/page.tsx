"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

const heroBackgrounds = ["https://images.unsplash.com/photo-1552422535-c45813c61732?q=80&w=2070&auto=format&fit=crop", "https://images.unsplash.com/photo-1571974599782-87624638275e?q=80&w=2000&auto=format&fit=crop", "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?q=80&w=2070&auto=format&fit=crop"];

const musicNotes = ["♪", "♫", "♬", "♩", "🎹"];

export default function Home() {
  const [currentBg, setCurrentBg] = useState(0);

  // Thêm state để theo dõi việc component đã mount trên Client chưa
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    // Đánh dấu là đã mount thành công trên trình duyệt
    setIsMounted(true);

    const timer = setInterval(() => {
      setCurrentBg((prev) => (prev + 1) % heroBackgrounds.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <main className="min-h-screen bg-stone-50">
      <section className="relative pt-48 pb-32 px-6 flex flex-col items-center justify-center min-h-[90vh] overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div key={currentBg} initial={{ opacity: 0, scale: 1.1 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1.5, ease: "easeOut" }} className="absolute inset-0 z-0">
            <Image src={heroBackgrounds[currentBg]} alt="Piano Background" fill className="object-cover" priority />
          </motion.div>
        </AnimatePresence>

        <div className="absolute inset-0 bg-black/60 z-10"></div>

        {/* CẬP NHẬT Ở ĐÂY: Chỉ render các nốt nhạc ngẫu nhiên khi isMounted = true */}
        <div className="absolute inset-0 z-20 pointer-events-none">
          {isMounted &&
            [...Array(12)].map((_, i) => (
              <motion.span key={i} initial={{ y: "110vh", x: Math.random() * 100 + "vw", opacity: 0 }} animate={{ y: "-10vh", opacity: [0, 0.4, 0] }} transition={{ duration: Math.random() * 10 + 10, repeat: Infinity, delay: Math.random() * 10, ease: "linear" }} className="absolute text-white/40 text-3xl drop-shadow-md">
                {musicNotes[i % musicNotes.length]}
              </motion.span>
            ))}
        </div>

        <motion.div initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.8, delay: 0.5 }} className="relative z-30 text-center max-w-4xl mx-auto">
          <h1 className="text-6xl md:text-8xl font-serif mb-6 text-white font-bold tracking-tight drop-shadow-lg">
            JO <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-400">Music</span>
          </h1>
          <p className="text-xl md:text-2xl text-stone-200 mb-12 max-w-2xl mx-auto font-light leading-relaxed drop-shadow-md">Nơi những phím đàn kể nên câu chuyện của tâm hồn. Khám phá không gian âm nhạc đẳng cấp bậc nhất.</p>

          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <Link href="/products" className="group relative bg-indigo-600 text-white px-12 py-5 rounded-full text-lg font-medium overflow-hidden shadow-2xl transition-all">
              <span className="relative z-10">Khám Phá Sản Phẩm</span>
              <div className="absolute inset-0 bg-indigo-700 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
            </Link>
            <Link href="/courses" className="bg-white/10 backdrop-blur-md text-white border-2 border-white/30 px-12 py-5 rounded-full text-lg font-medium hover:bg-white/20 hover:border-white/50 transition-all shadow-lg">
              Đăng Ký Học Đàn
            </Link>
          </div>
        </motion.div>

        <div className="absolute bottom-12 flex gap-4 z-30">
          {heroBackgrounds.map((_, i) => (
            <div key={i} className={`h-1.5 transition-all duration-500 rounded-full ${i === currentBg ? "w-12 bg-white" : "w-4 bg-white/30"}`}></div>
          ))}
        </div>
      </section>

      <section className="py-32 px-6 max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center mb-20">
          <h2 className="text-4xl font-serif text-indigo-950 mb-4 font-bold">Lựa Chọn Nghệ Sĩ</h2>
          <div className="w-20 h-1.5 bg-gradient-to-r from-amber-400 to-orange-400 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {[1, 2, 3].map((item) => (
            <motion.div key={item} whileHover={{ y: -15 }} className="bg-white rounded-[2.5rem] p-8 shadow-xl border border-slate-50 group cursor-pointer">
              <div className="aspect-[4/3] bg-slate-100 rounded-3xl mb-8 overflow-hidden relative">
                <div className="absolute inset-0 bg-indigo-900/0 group-hover:bg-indigo-900/10 transition-colors z-10"></div>
                <Image src={`https://placehold.co/800x600/eef2ff/312e81?text=Piano+Model+${item}`} alt="Piano" fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
              </div>
              <h3 className="text-2xl font-serif font-bold text-indigo-950 mb-2">Steinway Model {item}</h3>
              <p className="text-slate-500 font-light mb-6">Dòng Grand Piano cao cấp</p>
              <div className="flex justify-between items-center pt-6 border-t border-slate-50">
                <span className="text-amber-600 font-bold text-xl">Liên hệ</span>
                <span className="w-12 h-12 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-all">→</span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </main>
  );
}
