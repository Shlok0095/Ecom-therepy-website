'use client'

import Link from 'next/link'
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react'

import SiteImage from '@/components/media/SiteImage'
import GlareHover from '@/components/reactbits/GlareHover'
import ScrollReveal from '@/components/reactbits/ScrollReveal'
import PricingPackages from '@/components/services/PricingPackages'
import ScreenPreview from '@/components/services/ScreenPreview'
import ServiceEnquiry from '@/components/services/ServiceEnquiry'
import ServiceFaq from '@/components/services/ServiceFaq'
import ServiceHero from '@/components/services/ServiceHero'
import ServiceProcess from '@/components/services/ServiceProcess'
import ServiceSpecialisms from '@/components/services/ServiceSpecialisms'
import { IconTile } from '@/components/ui/Card'
import Reveal from '@/components/ui/Reveal'
import Section from '@/components/ui/Section'
import SectionLabel from '@/components/ui/SectionLabel'
import ServiceIcon from '@/components/ui/ServiceIcon'
import { getServiceBySlug, type ServiceItem } from '@/lib/content'
import { serviceImageId } from '@/lib/images'
import { getServiceDetails } from '@/lib/service-details'
import { getServiceGuide } from '@/lib/service-guide'

type Props = {
  service: ServiceItem
  prev: ServiceItem
  next: ServiceItem
}

/**
 * One service, in one consistent order:
 *   1 hero (introduction, price, enquiry, photo)  2 what the service means, in plain language  3 what we deliver,
 *   with an interface preview  4 key capabilities  5 technologies, value and use cases  6 packages, prices, add-ons
 *   7 how it works and what to expect on delivery  8 FAQ  9 related services  10 enquiry.
 * Plain-language copy is in lib/service-guide.ts, prices in lib/pricing-data.ts, structure in lib/service-details.ts,
 * and the technical description and capabilities are the service's existing entry in lib/content.ts.
 */
export default function ServiceDetail({ service, prev, next }: Props) {
  const details = getServiceDetails(service.slug)
  const guide = getServiceGuide(service.slug)
  const related = (details?.related ?? []).flatMap((r) => {
    const s = getServiceBySlug(r.slug)
    return s ? [{ service: s, reason: r.reason }] : []
  })

  return (
    <article>
      <ServiceHero service={service} />

      {/* What the service means, in business language, beside a second, different photo */}
      <Section id="overview" tone="base" className="scroll-mt-24 py-16 md:py-20">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <Reveal distance={14}>
              <SectionLabel>What this means</SectionLabel>
            </Reveal>
            {guide ? (
              <>
                <div className="mt-4">
                  <ScrollReveal
                    mode="enter"
                    effect="rise"
                    splitBy="words"
                    stagger={0.045}
                    duration={0.7}
                    enableBlur={false}
                    containerClassName="!my-0"
                    textClassName="text-fluid-h2 text-fg"
                  >
                    {guide.meaning.headline}
                  </ScrollReveal>
                </div>
                <Reveal distance={16} delay={0.1} className="mt-5 space-y-4">
                  {guide.meaning.paragraphs.map((p) => (
                    <p key={p} className="text-fluid-lead text-fg-muted">
                      {p}
                    </p>
                  ))}
                </Reveal>
                <Reveal distance={14} delay={0.15} className="mt-7">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-fg">Often a good fit if you are…</h3>
                  <ul className="mt-3 space-y-2.5">
                    {guide.goodFor.map((g) => (
                      <li key={g} className="flex items-start gap-3 text-[0.95rem] leading-relaxed text-fg-muted">
                        <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-violet-soft" strokeWidth={1.75} aria-hidden />
                        {g}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </>
            ) : (
              <p className="mt-4 text-fluid-lead text-fg-muted">{service.description}</p>
            )}
          </div>

          <Reveal distance={24} duration={0.9} className="lg:col-span-6">
            <GlareHover
              width="100%"
              height="auto"
              borderRadius="22px"
              borderColor="rgba(0,0,0,0.08)"
              background="#ffffff"
              glareColor="#ffffff"
              glareOpacity={0.22}
              className="w-full shadow-lift"
            >
              <SiteImage
                id={serviceImageId(service.slug, 2)}
                aspect="4 / 3"
                sizes="(max-width: 1024px) 100vw, 560px"
                className="w-full"
              />
            </GlareHover>
          </Reveal>
        </div>
      </Section>

      {/* What we can build or deliver, with the kind of interface it produces */}
      <Section tone="deep" className="py-16 md:py-20">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <Reveal distance={14}>
              <SectionLabel>What we can build and deliver</SectionLabel>
              <p className="mt-4 text-[0.95rem] leading-relaxed text-fg-muted">{service.description}</p>
            </Reveal>
            {details && (
              <Reveal stagger={0.06} distance={16} className="mt-6 divide-y divide-line rounded-2xl border border-line bg-charcoal">
                {details.deliver.map((d, i) => (
                  <div key={d} className="flex items-center gap-4 px-5 py-4 text-[0.95rem] text-fg">
                    <span className="text-xs font-semibold tabular-nums text-violet-soft">{String(i + 1).padStart(2, '0')}</span>
                    {d}
                  </div>
                ))}
              </Reveal>
            )}
          </div>

          <Reveal distance={20} className="lg:col-span-7">
            <figure className="relative">
              <div
                aria-hidden
                className="pointer-events-none absolute -inset-x-4 -inset-y-6 lg:-inset-x-8 bg-[radial-gradient(closest-side,rgba(0,0,0,0.05),transparent)]"
              />
              <div className="relative rounded-3xl border border-line bg-gradient-to-b from-slate to-charcoal p-2.5 shadow-lift md:p-3">
                <div className="overflow-hidden rounded-[1.2rem] border border-line">
                  <ScreenPreview slug={service.slug} />
                </div>
              </div>
              <figcaption className="mt-3 text-center text-xs text-fg-muted">
                An illustration of the kind of interface this service produces.
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </Section>

      {/* Key features and capabilities */}
      <Section tone="base" className="py-16 md:py-20">
        <Reveal distance={14}>
          <SectionLabel>Key capabilities</SectionLabel>
        </Reveal>
        <Reveal stagger={0.05} distance={16} className="mt-4 grid gap-3 sm:grid-cols-2">
          {service.highlights.map((h) => (
            <div
              key={h}
              className="flex items-start gap-3 rounded-xl border border-line bg-charcoal p-4 text-sm leading-relaxed text-fg-muted"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan" strokeWidth={1.75} aria-hidden />
              {h}
            </div>
          ))}
        </Reveal>
        <ServiceSpecialisms slug={service.slug} />
      </Section>

      {/* Technologies, business value, use cases */}
      {details && (
        <Section tone="deep" className="py-16 md:py-20">
          <Reveal stagger={0.1} distance={18} className="grid gap-12 md:grid-cols-3 md:gap-10">
            <div>
              <SectionLabel>Technologies</SectionLabel>
              <ul className="mt-4 flex flex-wrap gap-2">
                {details.technologies.map((t) => (
                  <li
                    key={t}
                    className="rounded-full bg-ash px-3.5 py-1.5 text-xs font-medium text-fg-body ring-1 ring-inset ring-line"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <SectionLabel>Business value</SectionLabel>
              <ul className="mt-4 space-y-3">
                {details.value.map((v) => (
                  <li key={v} className="flex items-start gap-3 text-sm leading-relaxed text-fg-muted">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan" strokeWidth={1.75} aria-hidden />
                    {v}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <SectionLabel>Use cases</SectionLabel>
              <ul className="mt-4 space-y-3">
                {details.useCases.map((u) => (
                  <li key={u} className="flex items-start gap-3 text-sm leading-relaxed text-fg-muted">
                    <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-violet-soft" strokeWidth={1.75} aria-hidden />
                    {u}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </Section>
      )}

      <PricingPackages service={service} />
      <ServiceProcess service={service} />
      <ServiceFaq service={service} />

      {/* Related services (kept quiet: a plain list), then the neighbours in the series */}
      <Section tone="deep" className="py-14 md:py-16">
        {related.length > 0 && (
          <>
            <Reveal distance={14}>
              <SectionLabel>Related services</SectionLabel>
            </Reveal>
            <Reveal distance={16} className="mt-4 max-w-3xl divide-y divide-line overflow-hidden rounded-2xl border border-line bg-charcoal/60">
              {related.map(({ service: s, reason }) => (
                <Link
                  key={s.slug}
                  href={`/services/${s.slug}`}
                  className="group flex items-center gap-4 px-5 py-4 transition-colors duration-200 hover:bg-slate/70 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-violet-soft"
                >
                  <IconTile className="h-9 w-9 rounded-lg">
                    <ServiceIcon slug={s.slug} />
                  </IconTile>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[0.95rem] font-medium text-fg transition-colors group-hover:text-violet-soft">
                      {s.title}
                    </span>
                    <span className="mt-0.5 block text-sm leading-snug text-fg-muted">{reason}</span>
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-fg-dim transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-violet-soft"
                    aria-hidden
                  />
                </Link>
              ))}
            </Reveal>
          </>
        )}

        <nav
          aria-label="Neighbouring services"
          className={`flex flex-col gap-3 text-sm sm:flex-row sm:justify-between ${related.length > 0 ? 'mt-10 border-t border-line pt-6' : ''}`}
        >
          <Link
            href={`/services/${prev.slug}`}
            className="inline-flex items-center gap-2 text-fg-muted transition-colors hover:text-fg"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden />
            <span>
              <span className="text-fg-muted">Previous: </span>
              {prev.title}
            </span>
          </Link>
          <Link
            href={`/services/${next.slug}`}
            className="inline-flex items-center gap-2 text-fg-muted transition-colors hover:text-fg sm:justify-end"
          >
            <span>
              <span className="text-fg-muted">Next: </span>
              {next.title}
            </span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
          </Link>
        </nav>
      </Section>

      <ServiceEnquiry service={service} />
    </article>
  )
}
