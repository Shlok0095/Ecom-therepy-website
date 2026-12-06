'use client'

import { Button } from '@/components/ui/Button'
import Reveal from '@/components/ui/Reveal'
import Section from '@/components/ui/Section'
import SectionHeading from '@/components/ui/SectionHeading'

const phases = [
  'Discovery & Scoping',
  'Architecture & Design',
  'Agile Engineering',
  'QA & Security Audit',
  'Launch & Support',
]

/** Home: the five delivery phases in one row. The full detail lives on /process. */
export default function Rhythm() {
  return (
    <Section tone="deep">
      <SectionHeading label="Process" title="Transparent phases, predictable cadence.">
        Five steps from first call to launch and beyond.
      </SectionHeading>

      <div className="relative mt-12">
        <div aria-hidden className="absolute left-0 right-0 top-5 hidden h-px bg-gradient-to-r from-violet-soft/40 via-line to-line md:block" />
        <Reveal stagger={0.08} distance={20} className="grid gap-6 md:grid-cols-5 md:gap-4">
          {phases.map((label, i) => (
            <div key={label} className="relative flex items-center gap-4 md:block">
              <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-violet-soft/40 bg-graphite text-sm font-semibold text-violet-soft shadow-card">
                {i + 1}
              </span>
              <p className="text-base font-semibold leading-snug text-fg md:mt-5">{label}</p>
            </div>
          ))}
        </Reveal>
      </div>

      <Reveal distance={14} className="mt-10">
        <Button href="/process" variant="secondary">
          See the full process →
        </Button>
      </Reveal>
    </Section>
  )
}
