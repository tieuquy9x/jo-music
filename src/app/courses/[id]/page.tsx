import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import coursesData from "../../../data/courses.json";

// BẮT BUỘC CÓ HÀM NÀY ĐỂ VERCEL KHÔNG BÁO LỖI
export function generateStaticParams() {
  return coursesData.map((course) => ({
    id: course.id.toString(),
  }));
}

export default function CourseDetailPage({ params }: { params: { id: string } }) {
  const course = coursesData.find((c) => c.id.toString() === params.id);

  if (!course) return notFound();

  return (
    <main className="pt-32 pb-20 px-6 max-w-5xl mx-auto min-h-screen">
      <Link href="/courses" className="text-slate-500 hover:text-indigo-600 mb-8 inline-block transition-colors font-medium">
        &larr; Xem các khóa học khác
      </Link>

      <div className="bg-indigo-950 text-white p-12 md:p-20 rounded-[3rem] shadow-2xl relative overflow-hidden">
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-amber-500 rounded-full mix-blend-screen filter blur-[100px] opacity-30"></div>

        <div className="relative z-10">
          <span className="text-sm uppercase tracking-widest text-amber-400 mb-6 block font-bold">Khóa học {course.level}</span>
          <h1 className="text-5xl md:text-6xl font-serif mb-8 leading-tight font-bold">{course.title}</h1>
          <p className="text-xl font-light text-indigo-100 leading-relaxed mb-12 max-w-3xl opacity-90">{course.desc} Bắt đầu hành trình âm nhạc của bạn với giáo trình được thiết kế bài bản, giúp người học nhanh chóng tiếp cận và làm chủ phím đàn.</p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12 py-8 border-y border-indigo-800/50">
            <div>
              <p className="text-indigo-300 text-sm mb-1">Thời lượng</p>
              <p className="text-lg font-medium">{course.duration}</p>
            </div>
            <div>
              <p className="text-indigo-300 text-sm mb-1">Hình thức</p>
              <p className="text-lg font-medium">1 kèm 1</p>
            </div>
            <div>
              <p className="text-indigo-300 text-sm mb-1">Cấp độ</p>
              <p className="text-lg font-medium">Lộ trình chuẩn</p>
            </div>
            <div>
              <p className="text-indigo-300 text-sm mb-1">Độ tuổi</p>
              <p className="text-lg font-medium">Từ 6 tuổi</p>
            </div>
          </div>

          <Link href="/contact" className="inline-block bg-white text-indigo-950 px-12 py-5 rounded-full font-bold hover:bg-indigo-50 transition-colors shadow-lg hover:-translate-y-1 transform duration-300">
            Đăng Ký Học Ngay
          </Link>
        </div>
      </div>
    </main>
  );
}
