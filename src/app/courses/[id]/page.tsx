import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import coursesData from "../../../data/courses.json";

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
      <Link href="/courses" className="text-stone-500 hover:text-neutral-900 mb-8 inline-block transition-colors font-light">
        &larr; Xem các khóa học khác
      </Link>

      <div className="bg-neutral-950 text-stone-100 p-12 md:p-20 rounded-[3rem] shadow-2xl relative overflow-hidden">
        {/* Element trang trí */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-stone-800 rounded-full blur-[100px] opacity-50 -translate-y-1/2 translate-x-1/2"></div>

        <div className="relative z-10">
          <span className="text-sm uppercase tracking-widest text-stone-400 mb-6 block font-medium">Khóa học {course.level}</span>
          <h1 className="text-5xl md:text-6xl font-serif mb-8 leading-tight">{course.title}</h1>
          <p className="text-xl font-light text-stone-300 leading-relaxed mb-12 max-w-3xl">{course.desc} Bắt đầu hành trình âm nhạc của bạn với giáo trình được thiết kế bài bản, giúp người học nhanh chóng tiếp cận và làm chủ phím đàn.</p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12 py-8 border-y border-neutral-800">
            <div>
              <p className="text-stone-500 text-sm mb-1">Thời lượng</p>
              <p className="text-lg font-medium">{course.duration}</p>
            </div>
            <div>
              <p className="text-stone-500 text-sm mb-1">Hình thức</p>
              <p className="text-lg font-medium">1 kèm 1</p>
            </div>
            <div>
              <p className="text-stone-500 text-sm mb-1">Cấp độ chứng chỉ</p>
              <p className="text-lg font-medium">ABRSM Grade 1-8</p>
            </div>
            <div>
              <p className="text-stone-500 text-sm mb-1">Độ tuổi</p>
              <p className="text-lg font-medium">Từ 6 tuổi</p>
            </div>
          </div>

          <Link href="/contact" className="inline-block bg-stone-100 text-neutral-950 px-10 py-4 rounded-full font-medium hover:bg-stone-300 transition-colors">
            Đăng Ký Học Ngay
          </Link>
        </div>
      </div>
    </main>
  );
}
