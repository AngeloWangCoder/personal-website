# 摄影作品集站点

单页静态站：Introduction → My work → Pricing → Contact。App Router，全站零 `"use client"`，关掉 JavaScript 也能读完四块内容。

技术栈来自 shadcn 模板（preset `b5rR41Mtnc`），在其上做了设计令牌与内容层。

## 本地跑起来

```bash
pnpm install
pnpm dev      # http://localhost:3000
pnpm build    # 静态产出
pnpm lint
pnpm typecheck
```

## 换照片：十二项清单

现在所有照片位都是 picsum 占位图（`https://picsum.photos/seed/portfolio-<编号>/<宽>/<高>`）。逐项替换：

1. 把真实图片放进 `public/photos/`，建议按清单像素导出（WebP 或 AVIF，单张 ≤ 300KB）。
2. 打开 `content/site.ts`，把对应槽位的 `src` 改成 `/photos/<文件名>`。
3. 顺手核对同一项的 `alt`、`caption`、`year` 是否还说得准。
4. 全部换完后，删掉 `next.config.ts` 里的 `images.remotePatterns`（picsum 两行）——上线版本不允许保留任何远端占位图引用（R-04）。

| 编号 | 位置 | 用途 | 画幅比例 | 建议最少像素 | 改哪里 |
|---|---|---|---|---|---|
| P-01 | Introduction 主视觉 | 摄影师本人环境肖像 | 3:4 竖 | 1200×1600 | `profile.portrait.src` |
| W-01 | My work 开篇全幅 | 最能代表主线业务的场景 | 3:2 横 | 1800×1200 | `photos[W-01].src` |
| W-02 | 并排左 | 类型 A | 3:2 横 | 1200×800 | `photos[W-02].src` |
| W-03 | 并排右 | 类型 A/B | 3:2 横 | 1200×800 | `photos[W-03].src` |
| W-04 | 跨列竖幅 | 婚礼现场或人像竖构图 | 2:3 竖 | 1000×1500 | `photos[W-04].src` |
| W-05 | 全幅 | 大场景 / 团体 | 3:2 横 | 1800×1200 | `photos[W-05].src` |
| W-06 | 并排左 | 类型 B | 4:5 竖 | 960×1200 | `photos[W-06].src` |
| W-07 | 并排右 | 类型 B | 1:1 | 1080×1080 | `photos[W-07].src` |
| W-08 | 竖幅 | 类型 C 特写 | 4:5 竖 | 960×1200 | `photos[W-08].src` |
| W-09 | 收尾全幅 | 安静、收束情绪的一张 | 3:2 横 | 1800×1200 | `photos[W-09].src` |
| O-01 | OG 分享预览图 | 站点被分享时显示 | 1.91:1 | 1200×630 | 替换 `public/og.png` 文件本身 |
| A-01 | favicon | 品牌首字母或标记，非照片 | 1:1 | 512×512 | 替换 `app/icon.svg` 文件本身 |

O-01 与 A-01 现在是本地生成的品牌图（不是照片），可以直接用，也可以换成你希望被分享时显示的那张。

## 改文案

只有 `content/site.ts` 一个文件。五个对象对应需求 §8.3：`site` / `profile` / `photos` / `pricingTiers` / `contact`。组件里不写任何文案与图片路径。

- 名字、标题、描述、OG：`site`
- 一句定位与自述（70–110 词）：`profile`
- 作品：`photos`，`id` 就是上表编号
- 价格档：`pricingTiers`，`key` 同时是作品类别的唯一来源
- 邮箱与联系提示：`contact`

照片少于 9 张直接删条目，栅格按编号取跨度，不会串位，也不会留空框；多于 12 张请自己取舍，站点不做分页与"加载更多"。

## 待确认的四项（当前填的是假设值）

| 编号 | 问题 | 现在填的 | 位置 |
|---|---|---|---|
| Q-01 | 邮箱地址 | `angelocoder666@gmail.com` | `contact.email` |
| Q-02 | 站点使用的姓名/品牌写法 | `Angelo Wang`，坐标 Portland, Oregon | `site.authorName` / `site.title` / `profile` |
| Q-03 | 拍摄类型清单 | Wedding / Portrait / Commercial | `pricingTiers[].key` |
| Q-04 | 各档起价与币种 | $1,800 / $350 / $900，USD | `pricingTiers[].fromPrice` |

改这四处不会影响布局。类别名与价格档名同源（类型由 `pricingTiers` 推导），改类别名时 `photos[].category` 会编译报错提醒你同步。

## 部署

设置 `NEXT_PUBLIC_SITE_URL` 为你的正式域名，canonical、OG 与 sitemap 会跟着走；不设时用 `https://angelowangcoder.github.io/personal-website` 占位。

如果最终部署到没有图片优化服务的纯静态托管（如 GitHub Pages），在 `next.config.ts` 里打开：

```ts
images: { unoptimized: true }
```

## 设计令牌

`app/globals.css` 的 `:root` 是色板与语义映射，`@layer components` 是字号字距。业务组件只引用 token 名（`text-ink`、`bg-paper`、`type-h2` 等），不写十六进制。仅浅色，无暗色切换。

字体自托管在 `lib/fonts/`：Public Sans 400/500（正文与 UI）+ Newsreader 400（标题与价格数字），latin 子集。
