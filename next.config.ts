import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  images: {
    // 开发期占位图（需求 A-09）。picsum 会 302 到 fastly 域名，两个都要放行。
    // R-04：上线前所有照片换成本地文件后，这段 remotePatterns 应删除。
    remotePatterns: [
      { protocol: "https", hostname: "picsum.photos" },
      { protocol: "https", hostname: "fastly.picsum.photos" },
    ],
  },
}

export default nextConfig
