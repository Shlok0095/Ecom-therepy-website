'use client'

import Link from 'next/link'
import { ChevronRight } from 'lucide-react'

import Reveal from '@/components/ui/Reveal'
import Section from '@/components/ui/Section'
import SectionHeading from '@/components/ui/SectionHeading'
import ServiceIcon from '@/components/ui/ServiceIcon'
import { getServiceBySlug } from '@/lib/content'
import { ENGAGEMENT_PATHS } from '@/lib/service-details'

/**
 * How the services combine. Each row is a common sequence of the real services, every step a link to that
 * service's page. These are patterns, not claims about past clients.
 */
export default function ServicesPaths() {
  return (
    <Section tone="deep">
      <SectionHeading label="Working together" title="Services that build on each other.">
        Most projects combine several. These are common sequences, and each step opens its service.
      </SectionHeading>

      <Reveal stagger={0.08} distance={20} className="mt-12 divide-y divide-line border-y border-line">
        {ENGAGEMENT_PATHS.map((path) => (
          <div
            key={path.title}
            className="grid gap-5 py-7 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.7fr)] lg:items-center lg:gap-12"
          >
            <div>
              <h3 className="text-fluid-h3 text-fg">{path.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-fg-muted">{path.summary}</p>
            </div>
            <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-3">
              {path.steps.map((slug, i) => {
                const s = getServiceBySlug(slug)
                if (!s) return null
                return (
                  <li key={slug} className="flex items-center gap-1.5">
                    <Link
                      href={`/services/${s.slug}`}
                      className="group inline-flex items-center gap-2 rounded-full border border-line bg-charcoal px-3.5 py-2 text-[0.82rem] font-medium text-fg-muted transition-colors duration-200 hover:border-violet-soft/45 hover:bg-slate hover:text-fg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-soft"
                    >
                      <span className="text-[0.7rem] font-semibold tabular-nums text-violet-soft">{i + 1}</span>
                      <ServiceIcon slug={s.slug} className="h-4 w-4 text-fg-dim transition-colors group-hover:text-violet-soft" />
                      {s.title}
                    </Link>
                    {/* on phones the chips stack, and their numbers already show the order */}
                    {i < path.steps.length - 1 && <ChevronRight className="hidden h-4 w-4 shrink-0 text-fg-dim sm:block" aria-hidden />}
                  </li>
                )
              })}
            </ol>
          </div>
        ))}
      </Reveal>
    </Section>
  )
}
