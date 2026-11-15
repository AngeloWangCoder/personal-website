import { Contact } from "@/components/sections/contact"
import { MyWork } from "@/components/sections/my-work"
import { Introduction } from "@/components/sections/introduction"
import { Pricing } from "@/components/sections/pricing"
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
        <Introduction />
        <MyWork />
        <Pricing />
        <Contact />
      </main>
      <SiteFooter />
    </>
  )
}
