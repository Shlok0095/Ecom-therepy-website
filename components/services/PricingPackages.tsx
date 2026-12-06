'use client'

import { CheckCircle2, Clock, Info, MinusCircle } from 'lucide-react'
import type { CSSProperties } from 'react'

import SpotlightCard from '@/components/reactbits/SpotlightCard'
import { Button } from '@/components/ui/Button'
import Reveal from '@/components/ui/Reveal'
import Section from '@/components/ui/Section'
import SectionHeading from '@/components/ui/SectionHeading'
import SectionLabel from '@/components/ui/SectionLabel'
import { whatsappHref } from '@/lib/contact'
import type { ServiceItem } from '@/lib/content'
import {
  PRICING_META,
  formatINR,
  getPricing,
  gstBreakdown,
  gstLabel,
  packagePriceLabel,
  resolveSupport,
} from '@/lib/pricing'

const SURFACE = { '--spotlight-card-surface': '#ffffff' } as CSSProperties
const FEATURED_SURFACE = { '--spotlight-card-surface': '#fcfcfc' } as CSSProperties
const SPOTLIGHT = { spotlightColor: '#000000', intensity: 0.16, spotlightSize: 300, softness: 0.75, borderGlow: 0.75, theme: 'light' } as const

/**
 * A service's packages and prices, all read from lib/pricing-data.ts: three packages with their starting price,
 * delivery time and what is included, then what is not covered, optional add-ons, ongoing support, and the GST and
 * quotation notes. Nothing here is typed per service.
 */
export default function PricingPackages({ service }: { service: ServiceItem }) {
  const pricing = getPricing(service.slug)
  if (!pricing) return null

  const enquiry = (packageName: string) =>
    whatsappHref(
      `Hi, I'm interested in the ${packageName} package of your ${service.title} service. Could you share what is included and a quotation?`
    )

  return (
    <Section id="packages" tone="base" className="scroll-mt-24 py-16 md:py-20">
      <SectionHeading label="Packages & pricing" title="Clear starting prices.">
        Choose the scope closest to your project. Each price is a starting point for that scope, and we confirm a fixed
        quotation once we understand your requirements.
      </SectionHeading>

      <Reveal stagger={0.1} distance={22} role="list" className="mt-10 grid gap-5 lg:grid-cols-3 lg:items-stretch">
        {pricing.packages.map((pkg) => (
          <SpotlightCard
            key={pkg.id}
            role="listitem"
            data-testid="price-package"
            {...SPOTLIGHT}
            style={pkg.featured ? FEATURED_SURFACE : SURFACE}
            className={`!rounded-2xl !p-6 sm:!p-7 ${pkg.featured ? 'ring-1 ring-inset ring-violet-soft/35' : ''}`}
          >
            <div className="flex h-full flex-col">
              <h3 className="text-lg font-semibold text-fg">{pkg.name}</h3>
              <p className="mt-1.5 min-h-[2.75rem] text-sm leading-snug text-fg-muted">{pkg.suits}</p>

              <div className="mt-5 border-t border-line pt-5">
                <p className="text-xs font-medium uppercase tracking-[0.14em] text-fg-muted">
                  {pkg.scopeBased ? 'Starting from' : 'Starting at'}
                </p>
                <p data-testid="package-price" className="mt-1 text-[1.9rem] font-semibold leading-none tracking-tight text-fg">
                  {packagePriceLabel(pkg)}
                </p>
                <p className="mt-2 text-xs text-fg-muted" data-testid="package-gst">
                  {gstLabel()} · {formatINR(gstBreakdown(pkg.price).base)} + {formatINR(gstBreakdown(pkg.price).gst)} GST
                </p>
              </div>

              <p className="mt-4 inline-flex items-center gap-2 text-sm text-fg-muted">
                <Clock className="h-4 w-4 text-violet-soft" strokeWidth={1.75} aria-hidden />
                <span>
                  Typical timeline: <span className="text-fg">{pkg.timeline}</span>
                </span>
              </p>

              <ul className="mt-5 flex-1 space-y-2.5">
                {pkg.includes.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-fg-muted">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan" strokeWidth={1.75} aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>

              <Button
                href={enquiry(pkg.name)}
                variant={pkg.featured ? 'primary' : 'secondary'}
                size="md"
                className="mt-7 w-full"
                data-testid="package-enquiry"
                aria-label={`Enquire on WhatsApp about the ${pkg.name} package`}
              >
                Enquire on WhatsApp
              </Button>
            </div>
          </SpotlightCard>
        ))}
      </Reveal>

      <Reveal stagger={0.08} distance={18} className="mt-6 grid gap-5 lg:grid-cols-3">
        <div className="rounded-2xl border border-line bg-charcoal/70 p-6">
          <SectionLabel>Not included</SectionLabel>
          <ul className="mt-4 space-y-2.5">
            {pricing.excludes.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-fg-muted">
                <MinusCircle className="mt-0.5 h-4 w-4 shrink-0 text-fg-dim" strokeWidth={1.75} aria-hidden />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-line bg-charcoal/70 p-6">
          <SectionLabel>Optional add-ons</SectionLabel>
          <dl className="mt-4 divide-y divide-line">
            {pricing.addOns.map((a) => (
              <div key={a.name} className="flex items-baseline justify-between gap-4 py-2.5 first:pt-0 last:pb-0">
                <dt className="text-sm text-fg-muted">{a.name}</dt>
                <dd className="shrink-0 text-right text-sm text-fg">
                  <span className="text-fg-muted">from </span>
                  {formatINR(a.from)}
                  <span className="block text-xs text-fg-muted">{a.per}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="rounded-2xl border border-line bg-charcoal/70 p-6">
          <SectionLabel>{pricing.support.length ? 'After launch' : 'How plans work'}</SectionLabel>
          {pricing.support.length > 0 ? (
            <dl className="mt-4 divide-y divide-line">
              {pricing.support.map((option) => {
                const resolved = resolveSupport(option)
                if (!resolved) return null
                return (
                  <div key={option.planId} className="py-2.5 first:pt-0 last:pb-0">
                    <div className="flex items-baseline justify-between gap-4">
                      <dt className="text-sm font-medium text-fg">{resolved.plan.name}</dt>
                      <dd className="shrink-0 text-sm text-fg" data-testid="support-price">
                        <span className="text-fg-muted">from </span>
                        {formatINR(resolved.plan.price)}
                        <span className="text-fg-muted"> / month</span>
                      </dd>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-fg-muted">{resolved.note}</p>
                  </div>
                )
              })}
            </dl>
          ) : (
            <p className="mt-4 text-sm leading-relaxed text-fg-muted">
              These are monthly plans: pick the one that fits, change it later and stop it any time. Larger new features
              are quoted separately.
            </p>
          )}
        </div>
      </Reveal>

      <Reveal distance={14} className="mt-6">
        <p className="flex items-start gap-3 rounded-xl border border-line bg-midnight/60 px-5 py-4 text-sm leading-relaxed text-fg-muted">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-violet-soft" strokeWidth={1.75} aria-hidden />
          <span data-testid="price-disclaimer">{PRICING_META.disclaimer}</span>
        </p>
      </Reveal>
    </Section>
  )
}
