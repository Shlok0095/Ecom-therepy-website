'use client'

import {
  Activity,
  Bug,
  EyeOff,
  FileCheck2,
  FileSearch,
  KeyRound,
  Layers,
  Lock,
  PackageSearch,
  ShieldCheck,
  Timer,
  type LucideIcon,
} from 'lucide-react'
import type { CSSProperties } from 'react'

import SpotlightCard from '@/components/reactbits/SpotlightCard'
import { IconTile } from '@/components/ui/Card'
import Reveal from '@/components/ui/Reveal'
import Section from '@/components/ui/Section'
import SectionHeading from '@/components/ui/SectionHeading'

import Stats from './Stats'

const pillars: { Icon: LucideIcon; title: string; body: string }[] = [
  { Icon: Layers, title: 'End-to-end ownership', body: 'UI, application logic, data and cloud, delivered as one accountable team.' },
  { Icon: ShieldCheck, title: 'Security by default', body: 'OWASP-aligned practices, dependency scanning and structured testing.' },
  { Icon: Timer, title: 'Predictable delivery', body: 'Two-week sprints, each closed with a working demo.' },
  { Icon: FileCheck2, title: 'Clean handover', body: 'You own the code, infrastructure and data, documented and maintainable.' },
]

const securityPractices: { Icon: LucideIcon; label: string }[] = [
  { Icon: ShieldCheck, label: 'OWASP Top 10 alignment' },
  { Icon: Bug, label: 'Penetration testing' },
  { Icon: FileSearch, label: 'Secure SDLC reviews' },
  { Icon: PackageSearch, label: 'Dependency & supply-chain scanning' },
  { Icon: Lock, label: 'Encryption in transit / at rest' },
  { Icon: KeyRound, label: 'RBAC & audit trails' },
  { Icon: Activity, label: 'Operational telemetry' },
  { Icon: EyeOff, label: 'Privacy-by-design' },
]

/** React Bits' SpotlightCard re-skinned to the site's raised charcoal surface (its default is a darker well). */
const SURFACE = { '--spotlight-card-surface': '#1C202B' } as CSSProperties
const SPOTLIGHT = { spotlightColor: '#A18BFF', intensity: 0.16, spotlightSize: 280, softness: 0.75, borderGlow: 0.75 } as const

/**
 * Home: why work with us. Four pillar cards beside the headline figures (the figures stretch to the cards' height,
 * so the two columns align), then the security practices as one structured panel: a header and a grid of eight
 * practices, each with its own icon.
 */
export default function WhyUs() {
  return (
    <Section tone="deep">
      <SectionHeading label="Why Ecom Therapy" title="Built for dependable delivery.">
        One partner, documented engineering, security throughout.
      </SectionHeading>

      <div className="mt-12 grid gap-5 lg:grid-cols-12 lg:items-stretch lg:gap-6">
        <Reveal stagger={0.08} distance={22} role="list" className="grid gap-4 sm:auto-rows-fr sm:grid-cols-2 lg:col-span-7">
          {pillars.map(({ Icon, title, body }, i) => (
            <SpotlightCard
              key={title}
              role="listitem"
              {...SPOTLIGHT}
              style={SURFACE}
              className="!rounded-2xl !p-5 sm:!p-6"
            >
              <span
                aria-hidden
                className="absolute right-5 top-5 hidden text-xs font-semibold tabular-nums text-fg-dim sm:block sm:right-6 sm:top-6"
              >
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className="flex items-start gap-4 sm:block">
                <IconTile>
                  <Icon strokeWidth={1.6} aria-hidden />
                </IconTile>
                <div className="sm:mt-5">
                  <h3 className="text-base font-semibold text-fg">{title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-fg-muted">{body}</p>
                </div>
              </div>
            </SpotlightCard>
          ))}
        </Reveal>

        <div className="lg:col-span-5">
          <Stats />
        </div>
      </div>

      <Reveal distance={18} className="mt-5 lg:mt-6">
        <SpotlightCard {...SPOTLIGHT} style={SURFACE} className="!rounded-2xl !p-0">
          <div className="flex items-center gap-3.5 border-b border-line px-5 py-4 sm:px-6 sm:py-5">
            <IconTile className="h-10 w-10 rounded-lg">
              <ShieldCheck strokeWidth={1.6} aria-hidden />
            </IconTile>
            <h3 className="text-base font-semibold text-fg">Security practices</h3>
          </div>
          <ul className="grid gap-1 p-3 sm:grid-cols-2 sm:p-4 lg:grid-cols-4">
            {securityPractices.map(({ Icon, label }) => (
              <li
                key={label}
                className="group flex items-center gap-3.5 rounded-xl px-3 py-3 transition-colors duration-200 hover:bg-white/[0.04]"
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-violet/15 text-violet-soft ring-1 ring-inset ring-violet/25 transition-colors duration-200 group-hover:bg-violet/25">
                  <Icon className="h-[18px] w-[18px]" strokeWidth={1.6} aria-hidden />
                </span>
                <span className="text-[0.92rem] leading-snug text-fg-muted transition-colors duration-200 group-hover:text-fg">
                  {label}
                </span>
              </li>
            ))}
          </ul>
        </SpotlightCard>
      </Reveal>
    </Section>
  )
}
