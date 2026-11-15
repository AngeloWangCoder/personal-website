import { contact, site } from "@/content/site"

const links = [
  { href: "#work", label: site.sectionLabels.work },
  { href: "#pricing", label: site.sectionLabels.pricing },
  { href: "#contact", label: site.sectionLabels.contact },
]

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-x-4 gap-y-1 px-5 py-3 md:px-8">
        <a
          href="#introduction"
          className="min-h-11 inline-flex items-center font-serif text-lg leading-none text-ink"
        >
          {site.authorName}
        </a>
        {/* 320px 下三个词横排放得下，因此不做汉堡菜单（技术方案 3/9） */}
        <nav aria-label="Primary">
          <ul className="flex items-center gap-1 md:gap-6">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="inline-flex min-h-11 items-center px-2 text-sm font-medium text-ink hover:text-accent"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        {/*
          AC-02 / F-03：Header 也是 mailto 入口，可见文本就是地址本身。
          独立 <a>，不进 links —— globals.css 给 li 设了 overflow-wrap:anywhere，
          邮箱放进 <li> 会在窄屏被撕成多行；whitespace-nowrap 在这里是必要的。
        */}
        <a
          href={`mailto:${contact.email}`}
          className="link-accent inline-flex min-h-11 items-center whitespace-nowrap text-sm text-ink-muted hover:text-accent"
        >
          {contact.email}
        </a>
      </div>
    </header>
  )
}
