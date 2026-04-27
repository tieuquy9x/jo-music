import React from "react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-neutral-950 text-stone-400 py-16 px-6 border-t border-neutral-800 mt-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <h3 className="text-2xl font-serif text-stone-100 mb-6">JO MUSIC</h3>
          <p className="font-light leading-relaxed">Nơi nuôi dưỡng tình yêu âm nhạc và cung cấp những nhạc cụ đẳng cấp nhất cho nghệ sĩ thực thụ.</p>
        </div>
        <div>
          <h4 className="text-stone-100 text-lg mb-6 font-medium">Liên kết</h4>
          <ul className="space-y-3 font-light">
            <li>
              <Link href="/products" className="hover:text-white transition-colors">
                Bộ sưu tập đàn
              </Link>
            </li>
            <li>
              <Link href="/courses" className="hover:text-white transition-colors">
                Chương trình học
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-white transition-colors">
                Liên hệ tư vấn
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="text-stone-100 text-lg mb-6 font-medium">Thông tin</h4>
          <ul className="space-y-3 font-light">
            <li>📍 123 Nguyễn Văn Linh, Quận 7, TP.HCM</li>
            <li>📞 Hotline: 0909 123 456</li>
            <li>✉️ Email: hello@harmonypiano.vn</li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-neutral-800 text-center text-sm font-light">© 2026 JO Music . All rights reserved.</div>
    </footer>
  );
}
