import { SectionLabel } from "@/components/section-label"
import { pricingTiers, site } from "@/content/site"

/** 币种符号属于格式化，不是文案；数字与币种本身来自 content/site.ts。 */
const currencySymbols: Record<string, string> = { USD: "$" }

export function Pricing() {
  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="border-t border-line py-16 md:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        <SectionLabel>{site.sectionLabels.pricing}</SectionLabel>
        <h2 id="pricing-heading" className="type-h2">
          {site.pricingHeading}
        </h2>
        <ul className="mt-10 grid grid-cols-1 gap-3 md:grid-cols-3 md:gap-5">
          {pricingTiers.map((tier) => (
            <li
              key={tier.key}
              className="flex flex-col border border-line bg-card p-6"
            >
              <h3 className="font-serif text-xl text-ink">{tier.name}</h3>
              <p className="type-meta mt-2">{tier.forWhom}</p>
              <p className="mt-6 flex flex-wrap items-baseline gap-x-2">
                <span className="type-meta text-ink">{site.pricePrefix}</span>
                <span className="type-price">
                  {currencySymbols[tier.currency] ?? ""}
                  {new Intl.NumberFormat("en-US").format(tier.fromPrice)}
                </span>
                <span className="type-meta text-ink">{tier.currency}</span>
              </p>
              <p className="type-meta mt-3">{tier.durationOrTurnaround}</p>
              <ul className="mt-6 flex flex-col gap-2 border-t border-line pt-6">
                {tier.includes.map((item) => (
                  <li key={item} className="type-body text-ink-muted">
                    {item}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
        <p className="type-meta mt-8 md:max-w-[62ch]">{site.pricingNote}</p>
      </div>
    </section>
  )
}
