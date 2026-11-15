import { site } from "@/content/site"

const links = [
  { href: "#work", label: "Work" },
  { href: "#pricing", label: "Pricing" },
  { href: "#contact", label: "Contact" },
]

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-5 py-3 md:px-8">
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
      </div>
    </header>
  )
}
