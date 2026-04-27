"use client";

import React from "react";
import { motion } from "framer-motion";

export default function ContactPage() {
  return (
    <main className="pt-40 pb-28 px-6 min-h-screen bg-stone-50 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 items-center">
        {/* Cột Trái: Thông tin */}
        <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="lg:w-1/2">
          <h1 className="text-4xl md:text-6xl font-serif text-indigo-950 mb-6 font-bold leading-tight">
            Hãy Để Chúng Tôi <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-orange-400">Lắng Nghe</span> Bạn
          </h1>
          <p className="text-slate-600 mb-12 font-light leading-relaxed text-lg max-w-lg">Đội ngũ chuyên gia của JO Music luôn sẵn sàng tư vấn nhạc cụ và lộ trình học phù hợp nhất cho định hướng nghệ thuật của bạn.</p>

          <div className="space-y-8 font-light text-slate-700">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-white rounded-full shadow-sm flex items-center justify-center text-xl shrink-0">📍</div>
              <div>
                <strong className="block font-medium text-indigo-950 mb-1">Địa chỉ trải nghiệm</strong>
                123 Nguyễn Văn Linh, Quận 7, TP.HCM
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-white rounded-full shadow-sm flex items-center justify-center text-xl shrink-0">📞</div>
              <div>
                <strong className="block font-medium text-indigo-950 mb-1">Hotline tư vấn</strong>
                0909 123 456
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-white rounded-full shadow-sm flex items-center justify-center text-xl shrink-0">🕰️</div>
              <div>
                <strong className="block font-medium text-indigo-950 mb-1">Giờ mở cửa</strong>
                08:00 - 21:00 (Thứ 2 - Chủ Nhật)
              </div>
            </div>
          </div>
        </motion.div>

        {/* Cột Phải: Form nổi 3D */}
        <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="lg:w-1/2 w-full">
          <div className="bg-white p-10 md:p-12 rounded-[2.5rem] shadow-[0_20px_50px_rgb(0,0,0,0.08)] border border-slate-50 relative">
            <form className="space-y-6 relative z-10">
              <div>
                <label className="block text-sm font-medium text-indigo-950 mb-2">Họ và tên</label>
                <input type="text" className="w-full border-2 border-slate-100 rounded-xl px-5 py-4 bg-slate-50 focus:bg-white focus:outline-none focus:border-indigo-400 transition-all duration-300" placeholder="Nhập tên của bạn" />
              </div>
              <div>
                <label className="block text-sm font-medium text-indigo-950 mb-2">Số điện thoại</label>
                <input type="tel" className="w-full border-2 border-slate-100 rounded-xl px-5 py-4 bg-slate-50 focus:bg-white focus:outline-none focus:border-indigo-400 transition-all duration-300" placeholder="Nhập số điện thoại" />
              </div>
              <div>
                <label className="block text-sm font-medium text-indigo-950 mb-2">Bạn quan tâm đến</label>
                <select className="w-full border-2 border-slate-100 rounded-xl px-5 py-4 bg-slate-50 focus:bg-white focus:outline-none focus:border-indigo-400 transition-all duration-300 appearance-none text-slate-600">
                  <option>Mua đàn Piano</option>
                  <option>Đăng ký khóa học</option>
                  <option>Bảo hành & Sửa chữa</option>
                </select>
              </div>
              <button type="button" className="w-full bg-indigo-950 text-white rounded-xl py-4 font-medium hover:bg-indigo-800 transition-colors shadow-lg mt-4 flex justify-center items-center gap-2 group">
                Gửi Yêu Cầu
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
