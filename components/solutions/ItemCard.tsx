'use client'

import { Check } from 'lucide-react'
import type { CSSProperties } from 'react'

import SolutionIcon from '@/components/solutions/SolutionIcon'
import SpotlightCard from '@/components/reactbits/SpotlightCard'
import { IconTile } from '@/components/ui/Card'
import type { SolutionItem } from '@/lib/solutions'

/** React Bits' SpotlightCard re-skinned to the site's white card surface, the same configuration the rest of the site uses. */
const SURFACE = { '--spotlight-card-surface': '#ffffff' } as CSSProperties
const SPOTLIGHT = { spotlightColor: '#000000', intensity: 0.16, spotlightSize: 280, softness: 0.75, borderGlow: 0.75, theme: 'light' } as const

/** One facility of a solution group: icon, name, a sentence, and the three things it covers. */
export default function ItemCard({ item, className = '' }: { item: SolutionItem; className?: string }) {
  return (
    <SpotlightCard
      id={item.id}
      role="listitem"
      data-testid="solution-item"
      {...SPOTLIGHT}
      style={SURFACE}
      className={`h-full scroll-mt-28 !rounded-2xl !p-6 ${className}`}
    >
      <div className="flex h-full flex-col">
        <IconTile>
          <SolutionIcon name={item.icon} />
        </IconTile>
        <h3 className="mt-5 text-lg font-semibold leading-snug text-fg">{item.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-fg-muted">{item.text}</p>
        <ul className="mt-5 space-y-2 border-t border-line pt-4">
          {item.points.map((p) => (
            <li key={p} className="flex items-start gap-2.5 text-sm leading-snug text-fg-muted">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" strokeWidth={2} aria-hidden />
              {p}
            </li>
          ))}
        </ul>
      </div>
    </SpotlightCard>
  )
}
