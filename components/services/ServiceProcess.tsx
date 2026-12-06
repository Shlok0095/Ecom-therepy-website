'use client'

import { CalendarClock, FileCheck2, MessagesSquare, Repeat2 } from 'lucide-react'

import { IconTile } from '@/components/ui/Card'
import Reveal from '@/components/ui/Reveal'
import Section from '@/components/ui/Section'
import SectionHeading from '@/components/ui/SectionHeading'
import SectionLabel from '@/components/ui/SectionLabel'
import type { ServiceItem } from '@/lib/content'
import { getPricing } from '@/lib/pricing'
import { COMMON_DELIVERY, getServiceGuide } from '@/lib/service-guide'

const DELIVERY_ICONS = [Repeat2, MessagesSquare, FileCheck2, CalendarClock]

/**
 * How the work runs, step by step for this service, and what the client can expect on delivery: the practices every
 * engagement shares (demo every two weeks, progress updates, ownership, handover), this service's own note, and the
 * indicative timeline of each package (read from the pricing data).
 */
export default function ServiceProcess({ service }: { service: ServiceItem }) {
  const guide = getServiceGuide(service.slug)
  const pricing = getPricing(service.slug)
  if (!guide) return null

  return (
    <Section id="process" tone="deep" className="scroll-mt-24 py-16 md:py-20">
      <SectionHeading label="How it works" title="A clear path from first call to launch.">
        The same disciplined process on every project, shaped for this service.
      </SectionHeading>

      <Reveal stagger={0.07} distance={18} role="list" className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {guide.workflow.map((step, i) => (
          <div key={step.title} role="listitem" data-testid="workflow-step" className="border-t border-line pt-6">
            <span className="text-sm font-semibold tabular-nums text-violet-soft">{String(i + 1).padStart(2, '0')}</span>
            <h3 className="mt-3 text-base font-semibold text-fg">{step.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-fg-muted">{step.text}</p>
          </div>
        ))}
      </Reveal>

      <div className="mt-16 grid gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <Reveal distance={16}>
            <SectionLabel>What to expect on delivery</SectionLabel>
            <p className="mt-4 text-[0.95rem] leading-relaxed text-fg-muted">{guide.deliveryNote}</p>
            {pricing && (
              <dl className="mt-6 divide-y divide-line rounded-2xl border border-line bg-charcoal/70">
                {pricing.packages.map((p) => (
                  <div key={p.id} className="flex items-baseline justify-between gap-4 px-5 py-3.5">
                    <dt className="text-sm text-fg-muted">{p.name}</dt>
                    <dd className="text-sm font-medium text-fg">{p.timeline}</dd>
                  </div>
                ))}
              </dl>
            )}
            <p className="mt-3 text-xs leading-relaxed text-fg-muted">
              Timelines are indicative and are confirmed in your quotation, once the scope is agreed.
            </p>
          </Reveal>
        </div>

        <Reveal stagger={0.08} distance={16} role="list" className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
          {COMMON_DELIVERY.map((item, i) => {
            const Icon = DELIVERY_ICONS[i]
            return (
              <div key={item.title} role="listitem" className="rounded-2xl border border-line bg-charcoal p-5 shadow-card">
                <IconTile className="h-10 w-10 rounded-lg">
                  <Icon strokeWidth={1.6} aria-hidden />
                </IconTile>
                <h3 className="mt-4 text-[0.95rem] font-semibold text-fg">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-fg-muted">{item.text}</p>
              </div>
            )
          })}
        </Reveal>
      </div>
    </Section>
  )
}
