import { contact, site } from "@/content/site"

export function SiteFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-x-2 gap-y-1 px-5 py-8 text-sm text-ink-muted md:px-8">
        <span>
          © {year} {site.authorName}
        </span>
        <span aria-hidden="true">·</span>
        <a
          href={`mailto:${contact.email}`}
          className="link-accent inline-flex min-h-11 items-center text-ink-muted"
        >
          {contact.email}
        </a>
      </div>
    </footer>
  )
}
