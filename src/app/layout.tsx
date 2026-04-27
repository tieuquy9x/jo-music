import type { Metadata } from "next";
// Import cả Inter (sans-serif) và Playfair Display (serif) từ Google Fonts
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfairDisplay = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair-display" });

export const metadata: Metadata = {
  title: "JO MUSIC Piano Education - Nhạc Viện Piano Đẳng Cấp",
  description: "Trải nghiệm nghệ thuật piano hoàn mỹ và giáo dục âm nhạc chất lượng cao tại Harmony.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi" className={`${inter.variable} ${playfairDisplay.variable}`}>
      <body className="font-sans antialiased bg-stone-50 text-neutral-950 flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
