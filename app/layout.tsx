import type { Metadata, Viewport } from "next"

import "./globals.css"

import { site } from "@/content/site"
import { newsreader, publicSans } from "@/lib/fonts"

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  applicationName: site.authorName,
  authors: [{ name: site.authorName }],
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#fafaf8",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang={site.locale}
      className={`${publicSans.variable} ${newsreader.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  )
}
