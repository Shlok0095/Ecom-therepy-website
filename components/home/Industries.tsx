'use client'

import SiteImage from '@/components/media/SiteImage'
import GlareHover from '@/components/reactbits/GlareHover'
import Reveal from '@/components/ui/Reveal'
import Section from '@/components/ui/Section'
import SectionHeading from '@/components/ui/SectionHeading'
import { INDUSTRIES } from '@/lib/industries'

/**
 * Industries we build for. Each card pairs a photograph of the industry itself with what we typically build there.
 * (Capability, not client history: see lib/industries.ts.) React Bits' GlareHover gives the photos a restrained
 * light sweep on hover.
 */
export default function Industries() {
  return (
    <Section tone="deep">
      <SectionHeading label="Industries" title="Software shaped to your industry.">
        The sectors we build for, and what we typically build in each.
      </SectionHeading>

      <Reveal stagger={0.08} distance={22} role="list" className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {INDUSTRIES.map((industry) => (
          <article
            key={industry.id}
            role="listitem"
            data-testid="industry-card"
            className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-charcoal shadow-card transition-[transform,border-color,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:border-violet-soft/35 hover:shadow-lift motion-reduce:transition-none motion-reduce:hover:translate-y-0"
          >
            <GlareHover width="100%" height="auto" borderRadius="0px" background="#ffffff" glareOpacity={0.2} className="w-full">
              <SiteImage
                id={industry.image}
                aspect="16 / 10"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
                className="w-full"
                imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              />
            </GlareHover>
            <div className="flex flex-1 flex-col p-6">
              <h3 className="text-lg font-semibold text-fg">{industry.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-fg-muted">{industry.summary}</p>
              <ul className="mt-5 space-y-2 border-t border-line pt-5">
                {industry.solutions.map((s) => (
                  <li key={s} className="flex items-start gap-2.5 text-sm leading-snug text-fg-muted">
                    <span aria-hidden className="mt-[0.5em] h-1.5 w-1.5 shrink-0 rounded-full bg-violet-soft" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </Reveal>
    </Section>
  )
}
