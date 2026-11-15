import localFont from "next/font/local"

/**
 * 自托管 latin 子集（需求 A-01、技术方案 5/9）：≤2 字族、≤3 字重。
 * 文件来自 Google Fonts 的 latin 子集 woff2，Public Sans 为 400–500 可变字重。
 */
export const publicSans = localFont({
  src: "./fonts/public-sans-latin-400-500.woff2",
  variable: "--font-public-sans",
  weight: "400 500",
  style: "normal",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
})

export const newsreader = localFont({
  src: "./fonts/newsreader-latin-400.woff2",
  variable: "--font-newsreader",
  weight: "400",
  style: "normal",
  display: "swap",
  fallback: ["Georgia", "serif"],
})
