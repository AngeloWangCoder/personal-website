import type { MetadataRoute } from "next"

import { site } from "@/content/site"

export default function sitemap(): MetadataRoute.Sitemap {
  // 单页站：只索引基址，锚点不作为独立页面重复收录（E-07）。
  return [{ url: site.url, lastModified: new Date() }]
}
