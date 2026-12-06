'use client'

import Link from 'next/link'
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react'

import ScreenPreview from '@/components/services/ScreenPreview'
import CtaBand from '@/components/site/CtaBand'
import { IconTile } from '@/components/ui/Card'
import Container from '@/components/ui/Container'
import PageBackdrop from '@/components/ui/PageBackdrop'
import Reveal from '@/components/ui/Reveal'
import Section from '@/components/ui/Section'
import SectionLabel from '@/components/ui/SectionLabel'
import ServiceIcon from '@/components/ui/ServiceIcon'
import { getServiceBySlug, type ServiceItem } from '@/lib/content'
import { getServiceDetails } from '@/lib/service-details'

type Props = {
  service: ServiceItem
  prev: ServiceItem
  next: ServiceItem
}

/**
 * One service, in one consistent order: overview, what we deliver, key capabilities, technologies, business value,
 * use cases, related services, then the site's enquiry band. The structured parts come from lib/service-details;
 * the overview and capabilities are the service's existing description and highlights.
 */
export default function ServiceDetail({ service, prev, next }: Props) {
  const details = getServiceDetails(service.slug)
  const related = (details?.related ?? []).flatMap((r) => {
    const s = getServiceBySlug(r.slug)
    return s ? [{ service: s, reason: r.reason }] : []
  })

  return (
    <article>
      {/* Header */}
      <section className="relative isolate overflow-hidden border-b border-line pb-14 pt-36 md:pb-16 md:pt-44">
        <PageBackdrop />
        <Container>
          <Reveal distance={12} duration={0.6} trigger="mount">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-medium text-fg-muted transition-colors hover:text-fg"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden /> All services
            </Link>
          </Reveal>
          <Reveal trigger="mount" delay={0.1} distance={18} className="mt-6 max-w-3xl">
            <SectionLabel>
              Service {service.number}
              {details ? ` · ${details.category}` : ''}
            </SectionLabel>
            <h1 className="mt-4 text-balance text-fluid-h1 text-fg">{service.title}</h1>
            <p className="mt-5 max-w-xl text-fluid-lead text-fg-muted">{service.short}</p>
          </Reveal>
        </Container>
      </section>

      {/* The service's interface, in the same frame as its carousel card */}
      <Section tone="base" className="overflow-x-clip pb-0 pt-12 md:pb-0 md:pt-14">
        <Reveal distance={20}>
          <div className="relative mx-auto max-w-4xl">
            <div
              aria-hidden
              className="pointer-events-none absolute -inset-x-10 -inset-y-8 bg-[radial-gradient(closest-side,rgba(118,88,232,0.2),transparent)]"
            />
            <div className="relative rounded-3xl border border-white/[0.08] bg-gradient-to-b from-slate to-charcoal p-2.5 shadow-lift md:p-3">
              <div className="overflow-hidden rounded-[1.2rem] border border-white/[0.06]">
                <ScreenPreview slug={service.slug} />
              </div>
            </div>
          </div>
        </Reveal>
      </Section>

      {/* 1. Overview  2. What we deliver */}
      <Section tone="base" className="py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal distance={18} className="lg:col-span-5">
            <SectionLabel>Overview</SectionLabel>
            <p className="mt-4 text-lg leading-relaxed text-fg-muted">{service.description}</p>
          </Reveal>

          {details && (
            <div className="lg:col-span-7">
              <Reveal distance={14}>
                <SectionLabel>What we deliver</SectionLabel>
              </Reveal>
              <Reveal stagger={0.06} distance={16} className="mt-4 divide-y divide-line rounded-2xl border border-line bg-charcoal">
                {details.deliver.map((d, i) => (
                  <div key={d} className="flex items-center gap-4 px-5 py-4 text-[0.95rem] text-fg">
                    <span className="text-xs font-semibold tabular-nums text-violet-soft">{String(i + 1).padStart(2, '0')}</span>
                    {d}
                  </div>
                ))}
              </Reveal>
            </div>
          )}
        </div>
      </Section>

      {/* 3. Key capabilities */}
      <Section tone="deep" className="py-16 md:py-20">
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
      </Section>

      {/* 4. Technologies  5. Business value  6. Use cases */}
      {details && (
        <Section tone="base" className="py-16 md:py-20">
          <Reveal stagger={0.1} distance={18} className="grid gap-12 md:grid-cols-3 md:gap-10">
            <div>
              <SectionLabel>Technologies</SectionLabel>
              <ul className="mt-4 flex flex-wrap gap-2">
                {details.technologies.map((t) => (
                  <li
                    key={t}
                    className="rounded-full bg-violet/15 px-3.5 py-1.5 text-xs font-medium text-violet-soft ring-1 ring-inset ring-violet/25"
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

      {/* 7. Related services (kept quiet: a plain list), then the neighbours in the series */}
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
                    <span className="mt-0.5 block text-sm leading-snug text-fg-dim">{reason}</span>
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
              <span className="text-fg-dim">Previous: </span>
              {prev.title}
            </span>
          </Link>
          <Link
            href={`/services/${next.slug}`}
            className="inline-flex items-center gap-2 text-fg-muted transition-colors hover:text-fg sm:justify-end"
          >
            <span>
              <span className="text-fg-dim">Next: </span>
              {next.title}
            </span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
          </Link>
        </nav>
      </Section>

      {/* 8. Enquiry: the site's existing contact band, unchanged */}
      <CtaBand label="Next step" title="Ready to get started?" description="Tell us about your project. We will reply within 24 hours." primaryLabel="Start a conversation" />
    </article>
  )
}
