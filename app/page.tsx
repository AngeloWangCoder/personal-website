import { SiteFooter } from "@/components/sections/site-footer"
import { SiteHeader } from "@/components/sections/site-header"

export default function Page() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:bg-card focus:px-4 focus:py-2"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <section id="introduction" aria-labelledby="introduction-heading" />
        <section id="work" aria-labelledby="work-heading" />
        <section id="pricing" aria-labelledby="pricing-heading" />
        <section id="contact" aria-labelledby="contact-heading" />
      </main>
      <SiteFooter />
    </>
  )
}
