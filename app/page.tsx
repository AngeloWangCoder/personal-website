import { Contact } from "@/components/sections/contact"
import { Introduction } from "@/components/sections/introduction"
import { SiteFooter } from "@/components/sections/site-footer"
import { SiteHeader } from "@/components/sections/site-header"
import { site } from "@/content/site"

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
        <Introduction />
        <section id="work" aria-labelledby="work-heading" className="py-16 md:py-28">
          <div className="mx-auto max-w-[1200px] px-5 md:px-8">
            <h2 id="work-heading" className="type-h2">
              {site.workHeading}
            </h2>
          </div>
        </section>
        <section id="pricing" aria-labelledby="pricing-heading" className="py-16 md:py-28">
          <div className="mx-auto max-w-[1200px] px-5 md:px-8">
            <h2 id="pricing-heading" className="type-h2">
              {site.pricingHeading}
            </h2>
          </div>
        </section>
        <Contact />
      </main>
      <SiteFooter />
    </>
  )
}
