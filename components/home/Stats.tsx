'use client'

import CountUp from '@/components/reactbits/CountUp'
import Reveal from '@/components/ui/Reveal'

/** Figures below are all stated elsewhere on the site (services index, process, contact). */
const stats = [
  { to: 9, suffix: '', label: 'Service lines' },
  { to: 24, suffix: 'h', label: 'To a clear next step' },
  { to: 2, suffix: '-wk', label: 'Sprints, each with a demo' },
  { to: 10, suffix: '×', label: 'Load-test headroom' },
]

/**
 * The headline figures as one raised panel: the only place the cyan accent carries real weight. It fills the height
 * of whatever sits beside it (two even rows), with each figure centred in its cell, so it lines up with the pillar
 * cards instead of floating at the top.
 */
export default function Stats() {
  return (
    <Reveal
      stagger={0.08}
      distance={18}
      role="list"
      className="grid h-full grid-cols-2 grid-rows-2 gap-px overflow-hidden rounded-2xl border border-line-strong bg-line shadow-lift md:grid-cols-4 md:grid-rows-1 lg:grid-cols-2 lg:grid-rows-2"
    >
      {stats.map((s) => (
        <div
          key={s.label}
          role="listitem"
          className="flex flex-col justify-start bg-gradient-to-b from-slate to-charcoal px-5 py-7 sm:px-7 sm:py-9 lg:justify-center"
        >
          <p className="text-4xl font-semibold leading-none tracking-tight text-cyan lg:text-[2.75rem]">
            <CountUp to={s.to} duration={1.6} suffix={s.suffix} />
          </p>
          <p className="mt-3 text-sm leading-snug text-fg-muted">{s.label}</p>
        </div>
      ))}
    </Reveal>
  )
}
