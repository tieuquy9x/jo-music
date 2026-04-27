"use client";

import React from "react";
import { motion } from "framer-motion";
import coursesData from "../../data/courses.json";

export default function CoursesPage() {
  return (
    <main className="pt-40 pb-28 px-6 min-h-screen bg-stone-50">
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-20">
          <h1 className="text-4xl md:text-6xl font-serif text-indigo-950 mb-6 font-bold">
            Chương Trình <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-orange-400">Đào Tạo</span>
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto font-light">Giáo trình chuẩn quốc tế được giảng dạy bởi đội ngũ nghệ sĩ tâm huyết. Bắt đầu hành trình âm nhạc của bạn ngay hôm nay.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {coursesData.map((course, index) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              whileHover={{ y: -10 }}
              // Thẻ nền Xanh Navy đậm (indigo-950) rất sang trọng
              className="bg-indigo-950 text-white p-10 rounded-[2.5rem] shadow-xl relative overflow-hidden group"
            >
              {/* Hiệu ứng ánh sáng nền góc thẻ */}
              <div className="absolute -top-20 -right-20 w-48 h-48 bg-amber-500 rounded-full mix-blend-screen filter blur-[80px] opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>

              <div className="relative z-10">
                <span className="text-xs uppercase tracking-widest text-amber-400 font-semibold mb-4 block">{course.level}</span>
                <h3 className="text-3xl font-serif mb-4 font-bold">{course.title}</h3>
                <p className="font-light text-indigo-100 mb-10 leading-relaxed h-20 opacity-80">{course.desc}</p>

                <div className="pt-6 border-t border-indigo-800/50 flex justify-between items-center">
                  <span className="font-light text-sm text-indigo-200">⏱ {course.duration}</span>
                  <button className="text-sm font-medium hover:text-amber-400 transition-colors flex items-center gap-2">
                    ĐĂNG KÝ <span>→</span>
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
}
