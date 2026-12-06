'use client'

import SolutionIcon from '@/components/solutions/SolutionIcon'
import { IconTile } from '@/components/ui/Card'
import Reveal from '@/components/ui/Reveal'
import SectionLabel from '@/components/ui/SectionLabel'
import { specialismsFor } from '@/lib/specialisms'

/**
 * The named kinds of work inside one service (Shopify under web development, Android and iOS under mobile, AWS and
 * Azure under cloud...). Reads lib/specialisms.ts; renders nothing for a service that has none.
 */
export default function ServiceSpecialisms({ slug }: { slug: string }) {
  const items = specialismsFor(slug)
  if (items.length === 0) return null

  return (
    <div id="specialisms" className="mt-14 scroll-mt-24">
      <Reveal distance={14}>
        <SectionLabel>Specialisms</SectionLabel>
        <p className="mt-3 max-w-2xl text-[0.95rem] leading-relaxed text-fg-muted">
          The specific kinds of work this service covers, so you can see your need is on the list.
        </p>
      </Reveal>
      <Reveal stagger={0.05} distance={16} role="list" className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((s) => (
          <div
            key={s.title}
            role="listitem"
            data-testid="specialism"
            className="flex items-start gap-4 rounded-2xl border border-line bg-charcoal p-5 transition-colors duration-200 hover:border-line-hover"
          >
            <IconTile className="h-10 w-10 rounded-lg">
              <SolutionIcon name={s.icon} />
            </IconTile>
            <div>
              <h3 className="text-[0.95rem] font-semibold leading-snug text-fg">{s.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-fg-muted">{s.text}</p>
            </div>
          </div>
        ))}
      </Reveal>
    </div>
  )
}
