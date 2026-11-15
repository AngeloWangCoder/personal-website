/**
 * 唯一内容出口（需求 §8.3、F-11）。
 * 全站所有文案与图片路径只出现在这个文件里；组件不得写死任何内容。
 *
 * 需求 §15 的四个待确认项（Q-01…Q-04）按 §16 假设填值，已用注释标出：
 * 真实值到手后只改本文件，不需要动布局。
 */

import { slotById, type SlotId } from "@/lib/slots"

// Q-04：价格用"从 X 起"表达（§7、A-03）。档位名即作品类别集合（R-03/R-05）。
export const pricingTiers = [
  {
    key: "Wedding",
    name: "Wedding",
    forWhom: "Full-day coverage for two people and their families.",
    fromPrice: 1800,
    currency: "USD",
    includes: [
      "Two photographers, up to ten hours on site",
      "Getting-ready through the last dance",
      "600–800 edited images in a private gallery",
      "Print release and a five-year archive",
    ],
    durationOrTurnaround: "8–10 hours · images in 4 weeks",
  },
  {
    key: "Portrait",
    name: "Portrait",
    forWhom: "One person, one place, about ninety minutes.",
    fromPrice: 350,
    currency: "USD",
    includes: [
      "One location, or a walk between two",
      "30 edited images, colour-graded",
      "Outfit and location notes before we meet",
    ],
    durationOrTurnaround: "90 minutes · images in 1 week",
  },
  {
    key: "Commercial",
    name: "Commercial",
    forWhom: "Product, space and team images for a launch or a season.",
    fromPrice: 900,
    currency: "USD",
    includes: [
      "Half day on site, up to twelve set-ups",
      "Usage licence for two years, web and print",
      "Web and social crops delivered separately",
      "Contact sheet before the final edit",
    ],
    durationOrTurnaround: "4 hours on site · images in 2 weeks",
  },
] as const

/** 档名与作品类别同源（R-03）：填错类别编译期报错。 */
export type Category = (typeof pricingTiers)[number]["key"]

/** §9 画幅比例，直接进 CSS aspect-ratio。 */
export type Ratio = "3/2" | "2/3" | "4/5" | "1/1" | "3/4"

export type Photo = {
  id: "W-01" | "W-02" | "W-03" | "W-04" | "W-05" | "W-06" | "W-07" | "W-08" | "W-09"
  src: string
  alt: string
  ratio: Ratio
  category: Category
  caption: string
  year: number
}

/**
 * 开发期占位图（A-09）：picsum 固定 seed，同 seed 同图可复现。R-04 要求上线前全部换掉。
 * 宽高只从 §9 槽位表取：占位图、槽位表、README 三处必须指向同一画幅（AC-03），
 * 在这里再声明一遍就是双源，已经漂过一次。
 */
const placeholder = (id: SlotId) => {
  const { width, height } = slotById(id)
  return `https://picsum.photos/seed/portfolio-${id.toLowerCase()}/${width}/${height}`
}

// R-05：三档各 3 张，覆盖每一档至少 2 张。
export const photos: Photo[] = [
  {
    id: "W-01",
    src: placeholder("W-01"),
    alt: "Two people walking out of a stone chapel while guests throw rice",
    ratio: "3/2",
    category: "Wedding",
    caption: "St. Anne's Chapel, Gresham",
    year: 2025,
  },
  {
    id: "W-02",
    src: placeholder("W-02"),
    alt: "Bride adjusting her veil in a window with morning light",
    ratio: "3/2",
    category: "Wedding",
    caption: "Hawthorne House, Portland",
    year: 2025,
  },
  {
    id: "W-03",
    src: placeholder("W-03"),
    alt: "Long table under string lights with people talking after dinner",
    ratio: "3/2",
    category: "Wedding",
    caption: "Vineyard dinner, Newberg",
    year: 2024,
  },
  {
    id: "W-04",
    src: placeholder("W-04"),
    alt: "Man holding a sleeping child in a doorway at the end of a reception",
    ratio: "2/3",
    category: "Wedding",
    caption: "Family send-off, Astoria",
    year: 2024,
  },
  {
    id: "W-05",
    src: placeholder("W-05"),
    alt: "A team of eight people standing outside a workshop in work clothes",
    ratio: "3/2",
    category: "Commercial",
    caption: "Bench crew, Pearl District",
    year: 2026,
  },
  {
    id: "W-06",
    src: placeholder("W-06"),
    alt: "Ceramic bottles arranged on a linen cloth against a grey wall",
    ratio: "4/5",
    category: "Commercial",
    caption: "Skincare line, lookbook",
    year: 2026,
  },
  {
    id: "W-07",
    src: placeholder("W-07"),
    alt: "Close view of hands pulling thread through leather",
    ratio: "1/1",
    category: "Commercial",
    caption: "Saddlery, process shoot",
    year: 2025,
  },
  {
    id: "W-08",
    src: placeholder("W-08"),
    alt: "Woman looking away from the camera on a park bench in a coat",
    ratio: "4/5",
    category: "Portrait",
    caption: "Ruth, Washington Park",
    year: 2025,
  },
  {
    id: "W-09",
    src: placeholder("W-09"),
    alt: "Older man standing at the door of a wooden barn",
    ratio: "3/2",
    category: "Portrait",
    caption: "Walt, Yamhill County",
    year: 2024,
  },
]

// Q-02：站点使用的姓名/品牌写法；同时决定 H1、title、Footer 与 OG。
export const site = {
  title: "Angelo Wang — Photographer, Portland",
  description:
    "Wedding, portrait and commercial photography in Portland, Oregon. Full-day coverage, colour-graded galleries, published starting prices.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://angelowangcoder.github.io/personal-website",
  ogImage: "/og.png",
  authorName: "Angelo Wang",
  locale: "en",
  // 分区标题（§8.1）：属于文案，因此同样只存在于此文件。
  workHeading: "Selected Work",
  pricingHeading: "Rates by the kind of shoot",
  contactHeading: "Tell me about the day",
  // 分区标签：Header 锚点与 SectionLabel 共用同一份，改名只改一处（F-11）。
  sectionLabels: {
    work: "Work",
    pricing: "Pricing",
    contact: "Contact",
  },
  // Q-04 起价前缀，与 price 排版一起放在内容层，组件不写死。
  pricePrefix: "from",
  // Pricing 尾注（§8.1，≤30 词）
  pricingNote: "The list covers most of what I shoot. If your day looks different, write to me and I will quote it.",
} as const

// Q-02 + A-08：主视觉是摄影师本人环境肖像；若本人不愿出镜，换成最强一张代表作，比例不变（3:4）。
export const profile = {
  tagline: "Weddings, portraits and small commercial work in Oregon.",
  bio: "I picked up a camera at fifteen to photograph my grandmother's hands and never put it down. I shoot weddings, portraits and product work, most of it within a two-hour drive of Portland. I work quietly — fewer lights, longer looks, enough time for people to stop performing. Most of the frames I keep come from the ten minutes after someone thinks the shooting is over. If you hire me you get the whole day rather than a staged hour, and pictures that should still make sense five years from now.",
  portrait: {
    src: placeholder("P-01"),
    alt: "Photographer holding a camera at their side, standing outside a studio door",
  },
} as const

// Q-01：邮箱地址。AC-02 要求可见明文与 href 一致，A-06 接受垃圾邮件风险。
export const contact = {
  email: "angelocoder666@gmail.com",
  note: "Put the date, the location and what you are shooting for in the first line. I reply within two working days.",
} as const
