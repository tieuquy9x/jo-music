import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import pianosData from "../../../data/pianos.json";

// BẮT BUỘC CÓ HÀM NÀY ĐỂ VERCEL KHÔNG BÁO LỖI
export function generateStaticParams() {
  return pianosData.map((piano) => ({
    id: piano.id.toString(),
  }));
}

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const piano = pianosData.find((p) => p.id.toString() === params.id);

  if (!piano) return notFound();

  return (
    <main className="pt-32 pb-20 px-6 max-w-7xl mx-auto min-h-screen">
      <Link href="/products" className="text-slate-500 hover:text-indigo-600 mb-10 inline-block transition-colors font-medium tracking-wide">
        &larr; Trở về bộ sưu tập
      </Link>

      <div className="flex flex-col md:flex-row gap-16 items-center">
        {/* Cột Hình ảnh */}
        <div className="md:w-1/2 w-full">
          <div className="w-full aspect-[4/3] bg-slate-50 rounded-[2.5rem] overflow-hidden shadow-2xl border border-slate-100 relative">
            <Image src={piano.image} alt={piano.name} fill className="object-cover" />
          </div>
        </div>

        {/* Cột Thông tin */}
        <div className="md:w-1/2 flex flex-col justify-center">
          <span className="text-sm tracking-widest text-amber-500 font-bold uppercase mb-4">{piano.category}</span>
          <h1 className="text-4xl md:text-6xl font-serif text-indigo-950 mb-6 leading-tight font-bold">{piano.name}</h1>
          <p className="text-3xl font-light text-slate-700 mb-8">{piano.price}</p>

          <div className="prose prose-slate font-light leading-relaxed text-slate-600 mb-10">
            <p>Tuyệt tác {piano.name} mang đến âm sắc hoàn mỹ, sự tinh tế trong từng phím chạm, là lựa chọn hàng đầu của các nghệ sĩ biểu diễn và không gian sang trọng.</p>
            <ul className="mt-6 space-y-3 font-medium text-indigo-950">
              <li>✓ Bàn phím: 88 phím tiêu chuẩn quốc tế</li>
              <li>✓ Âm thanh: Mộc mạc, vang vọng, tinh tế</li>
              <li>✓ Bảo hành: 10 năm chính hãng</li>
            </ul>
          </div>

          <div className="flex gap-4">
            <Link href="/contact" className="bg-indigo-950 text-white px-10 py-5 rounded-full font-medium hover:bg-indigo-800 transition-colors shadow-lg text-center flex-1">
              Liên hệ tư vấn ngay
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
