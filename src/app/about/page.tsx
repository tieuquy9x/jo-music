"use client";

import React from "react";
import { motion } from "framer-motion";

export default function AboutPage() {
  return (
    <main className="pt-40 pb-28 px-6 min-h-screen bg-stone-50">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-4xl md:text-6xl font-serif text-indigo-950 mb-6 font-bold">
            Về <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-orange-400">JO Music</span>
          </h1>
          <p className="text-lg text-slate-600 font-light leading-relaxed">Chúng tôi là nơi kết nối những tâm hồn yêu âm nhạc, cung cấp những nhạc cụ đẳng cấp và môi trường giáo dục nghệ thuật chuyên nghiệp nhất.</p>
        </motion.div>
      </div>
    </main>
  );
}
