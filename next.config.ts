import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  turbopack: {
    root: process.cwd(),
  },
  images: {
    formats: ["image/avif", "image/webp"],
    // `Media` requests quality 80; Next 16 only allows listed values.
    qualities: [75, 80],
  },
};

export default nextConfig;
