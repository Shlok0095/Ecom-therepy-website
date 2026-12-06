'use client'

import Link from 'next/link'
import { ArrowUpRight, Info } from 'lucide-react'

import SiteImage from '@/components/media/SiteImage'
import { Button } from '@/components/ui/Button'
import Reveal from '@/components/ui/Reveal'
import Section from '@/components/ui/Section'
import SectionHeading from '@/components/ui/SectionHeading'
import { services } from '@/lib/content'
import { serviceImageId } from '@/lib/images'
import { PRICING_META, entryPackage, formatINR, gstLabel } from '@/lib/pricing'
import { SITE } from '@/lib/site'

/**
 * Every service with its starting price, as one scannable list. Each row opens that service's packages. Prices come
 * from lib/pricing-data.ts. Used on the homepage and on the Services page.
 */
export default function PricingOverview({ tone = 'base' }: { tone?: 'base' | 'deep' }) {
  return (
    <Section id="pricing" tone={tone} className="scroll-mt-24">
      <SectionHeading label="Pricing" title="Transparent starting prices.">
        In Indian rupees. {gstLabel()}. Every service has packages from entry level to advanced, so you can
        see whether it fits your budget before you get in touch.
      </SectionHeading>

      <Reveal stagger={0.04} distance={14} role="list" className="mt-10 grid grid-cols-[minmax(0,1fr)] gap-x-6 gap-y-0 lg:grid-cols-2">
        {services.map((s) => {
          const pkg = entryPackage(s.slug)
          if (!pkg) return null
          return (
            <Link
              key={s.slug}
              role="listitem"
              href={`/services/${s.slug}#packages`}
              data-testid="pricing-row"
              data-slug={s.slug}
              className="group flex min-w-0 items-center gap-3 border-b border-line px-1 py-4 transition-colors duration-200 hover:bg-slate/50 sm:gap-4 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-violet-soft sm:px-3"
            >
              <SiteImage
                id={serviceImageId(s.slug, 1)}
                aspect="1 / 1"
                sizes="56px"
                alt=""
                vignette={false}
                className="h-10 w-10 shrink-0 rounded-xl border border-line min-[400px]:h-12 min-[400px]:w-12 sm:h-14 sm:w-14"
                imgClassName="transition-transform duration-500 group-hover:scale-110 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              />
              <span className="min-w-0 flex-1">
                <span className="block text-[0.95rem] font-medium text-fg transition-colors group-hover:text-violet-soft">
                  {s.title}
                </span>
                <span className="mt-0.5 hidden truncate text-sm text-fg-muted sm:block">{s.short}</span>
              </span>
              <span className="shrink-0 text-right">
                <span className="block text-[0.65rem] font-medium uppercase tracking-[0.12em] text-fg-muted">Starting at</span>
                <span data-testid="pricing-row-price" className="text-base font-semibold tabular-nums text-fg min-[400px]:text-lg">
                  {formatINR(pkg.price)}
                </span>
                {pkg.unit === 'month' && <span className="block text-[0.7rem] leading-none text-fg-muted">per month</span>}
              </span>
              <ArrowUpRight
                className="hidden h-4 w-4 shrink-0 text-fg-dim transition-all duration-200 sm:block group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-violet-soft"
                aria-hidden
              />
            </Link>
          )
        })}
      </Reveal>

      <Reveal distance={14} className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex max-w-2xl items-start gap-3 text-sm leading-relaxed text-fg-muted">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-violet-soft" strokeWidth={1.75} aria-hidden />
          <span>{PRICING_META.disclaimer}</span>
        </p>
        <div className="flex shrink-0 flex-wrap items-center gap-x-5 gap-y-2">
          <Button href={SITE.quoteHref} variant="ghost">
            Full pricing guide
          </Button>
          <Button href="/contact" variant="secondary">
            Get a quotation
          </Button>
        </div>
      </Reveal>
    </Section>
  )
}
