'use client'

import { motion, useScroll, useSpring } from 'motion/react'
import { useRef } from 'react'

import Card from '@/components/ui/Card'
import Reveal from '@/components/ui/Reveal'
import Section from '@/components/ui/Section'

export type ProcessStep = {
  duration: string
  title: string
  desc: string
  deliverables: string[]
}

export default function Timeline({ steps }: { steps: ProcessStep[] }) {
  const trackRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ['start 65%', 'end 55%'] })
  const scaleY = useSpring(scrollYProgress, { stiffness: 110, damping: 28, restDelta: 0.001 })

  return (
    <Section tone="base" className="py-16 md:py-20">
      <div ref={trackRef} className="relative">
        {/* rail */}
        <div aria-hidden className="absolute bottom-0 left-5 top-2 w-px bg-line md:left-[10.5rem]" />
        <motion.div
          aria-hidden
          style={{ scaleY }}
          className="absolute bottom-0 left-5 top-2 w-px origin-top bg-gradient-to-b from-violet-soft to-cyan md:left-[10.5rem]"
        />

        <ol className="space-y-8 md:space-y-10">
          {steps.map((step, i) => (
            <li key={step.title} className="relative grid gap-4 pl-16 md:grid-cols-[9rem_minmax(0,1fr)] md:gap-14 md:pl-0">
              {/* node */}
              <span className="absolute left-0 top-0 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-violet-soft/40 bg-graphite text-sm font-semibold text-violet-soft shadow-card md:left-[9.5rem]">
                {i + 1}
              </span>

              <Reveal distance={16} className="md:pr-4 md:text-right">
                <p className="pt-2.5 text-xs font-medium uppercase tracking-[0.14em] text-violet-soft">{step.duration}</p>
              </Reveal>

              <Reveal distance={24} className="md:pl-10">
                <Card className="p-6 md:p-7">
                  <h2 className="text-fluid-h3 text-fg">{step.title}</h2>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-fg-muted">{step.desc}</p>
                  <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                    {step.deliverables.map((d) => (
                      <li key={d} className="flex items-start gap-2.5 text-sm leading-snug text-fg-muted">
                        <span aria-hidden className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-violet-soft" />
                        {d}
                      </li>
                    ))}
                  </ul>
                </Card>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  )
}
