import { SectionLabel } from "@/components/section-label"
import { contact, site } from "@/content/site"

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-line py-16 md:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        <SectionLabel>{site.sectionLabels.contact}</SectionLabel>
        <h2 id="contact-heading" className="type-h2">
          {site.contactHeading}
        </h2>
        <p className="type-bio mt-5 text-ink-muted">{contact.note}</p>
        {/* AC-02：可见文本就是邮箱本身；E-06：没有邮件客户端时可直接复制 */}
        <p className="mt-8">
          <a
            href={`mailto:${contact.email}`}
            className="link-accent inline-flex min-h-11 items-center text-lg font-medium"
          >
            {contact.email}
          </a>
        </p>
      </div>
    </section>
  )
}
