import type { Ratio } from "@/content/site"

/**
 * §9 十二项槽位表：编号 → 栅格跨度 + 画幅 + 建议像素 + 替换说明。
 * 跨度按 id 查表而不是按数组下标（R-06）：删掉一张不会让后面的图串位。
 */
export type SlotId =
  | "P-01"
  | "W-01"
  | "W-02"
  | "W-03"
  | "W-04"
  | "W-05"
  | "W-06"
  | "W-07"
  | "W-08"
  | "W-09"
  | "O-01"
  | "A-01"

export type Slot = {
  id: SlotId
  /** 页面上的位置 */
  area: string
  /** 摄影师要放什么 */
  use: string
  ratio: Ratio | "1.91/1"
  ratioLabel: string
  width: number
  height: number
  /** 12 列栅格跨度，仅作品区有意义 */
  span: number | null
  /** 换图时改的字段 */
  field: string
}

export const slots: Slot[] = [
  {
    id: "P-01",
    area: "Introduction 主视觉",
    use: "摄影师本人环境肖像",
    ratio: "3/4",
    ratioLabel: "3:4 竖",
    width: 1200,
    height: 1600,
    span: null,
    field: "profile.portrait.src",
  },
  { id: "W-01", area: "My work 开篇全幅", use: "最能代表主线业务的场景", ratio: "3/2", ratioLabel: "3:2 横", width: 1800, height: 1200, span: 12, field: "photos[W-01].src" },
  { id: "W-02", area: "并排左", use: "类型 A", ratio: "3/2", ratioLabel: "3:2 横", width: 1200, height: 800, span: 6, field: "photos[W-02].src" },
  { id: "W-03", area: "并排右", use: "类型 A/B", ratio: "3/2", ratioLabel: "3:2 横", width: 1200, height: 800, span: 6, field: "photos[W-03].src" },
  { id: "W-04", area: "跨列竖幅", use: "婚礼现场或人像竖构图", ratio: "2/3", ratioLabel: "2:3 竖", width: 1000, height: 1500, span: 4, field: "photos[W-04].src" },
  { id: "W-05", area: "全幅", use: "大场景 / 团体", ratio: "3/2", ratioLabel: "3:2 横", width: 1800, height: 1200, span: 8, field: "photos[W-05].src" },
  { id: "W-06", area: "并排左", use: "类型 B", ratio: "4/5", ratioLabel: "4:5 竖", width: 960, height: 1200, span: 6, field: "photos[W-06].src" },
  { id: "W-07", area: "并排右", use: "类型 B", ratio: "1/1", ratioLabel: "1:1", width: 1080, height: 1080, span: 6, field: "photos[W-07].src" },
  { id: "W-08", area: "竖幅", use: "类型 C 特写", ratio: "4/5", ratioLabel: "4:5 竖", width: 960, height: 1200, span: 4, field: "photos[W-08].src" },
  { id: "W-09", area: "收尾全幅", use: "安静、收束情绪的一张", ratio: "3/2", ratioLabel: "3:2 横", width: 1800, height: 1200, span: 8, field: "photos[W-09].src" },
  {
    id: "O-01",
    area: "OG 分享预览图",
    use: "站点被分享时显示",
    ratio: "1.91/1",
    ratioLabel: "1.91:1",
    width: 1200,
    height: 630,
    span: null,
    field: "public/og.png（文件替换，非内容字段）",
  },
  {
    id: "A-01",
    area: "favicon",
    use: "品牌首字母或标记，非照片",
    ratio: "1/1",
    ratioLabel: "1:1",
    width: 512,
    height: 512,
    span: null,
    field: "app/icon.svg（文件替换，非内容字段）",
  },
]

export const slotById = (id: SlotId): Slot =>
  slots.find((s) => s.id === id) ?? slots[0]

/** 桌面 12 列；768–1023 两列；<768 单列满宽（技术方案 4/9）。 */
export const spanClass = (span: number | null): string => {
  switch (span) {
    case 12:
      return "col-span-1 md:col-span-2 lg:col-span-12"
    case 8:
      // 768–1023 两列下 span-8 若映射成整行，会放不下同排的另一张而留下栅格空洞（E-02）。
      return "col-span-1 md:col-span-1 lg:col-span-8"
    case 6:
      return "col-span-1 md:col-span-1 lg:col-span-6"
    case 4:
      return "col-span-1 md:col-span-1 lg:col-span-4"
    default:
      return "col-span-1"
  }
}

/** 1200px 容器（含 32px 侧边距、20px 间距）下各跨度的实际渲染宽度，供 srcset 取值。 */
export const sizesForSpan = (span: number | null): string => {
  switch (span) {
    case 12:
      return "(min-width: 1024px) 1136px, (min-width: 768px) 50vw, 100vw"
    case 8:
      return "(min-width: 1024px) 752px, (min-width: 768px) 50vw, 100vw"
    case 6:
      return "(min-width: 1024px) 558px, (min-width: 768px) 50vw, 100vw"
    case 4:
      return "(min-width: 1024px) 364px, (min-width: 768px) 50vw, 100vw"
    default:
      return "100vw"
  }
}
