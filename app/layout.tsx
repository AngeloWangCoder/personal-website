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
  // E-07：canonical 指向基址，锚点不产生重复页面。
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: site.url,
    title: site.title,
    description: site.description,
    images: [
      {
        url: site.ogImage,
        width: 1200,
        height: 630,
        alt: site.title,
      },
    ],
  },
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
