/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', // Bắt buộc để xuất ra web tĩnh
  images: {
    unoptimized: true, // Cần thiết khi dùng 'export' vì Next.js không thể chạy server tối ưu ảnh
  },
};

export default nextConfig;