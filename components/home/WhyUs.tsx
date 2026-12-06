'use client'

import { Activity, Bug, EyeOff, FileSearch, KeyRound, Lock, PackageSearch, ShieldCheck, type LucideIcon } from 'lucide-react'
import type { CSSProperties } from 'react'

import SpotlightCard from '@/components/reactbits/SpotlightCard'
import { IconTile } from '@/components/ui/Card'
import Reveal from '@/components/ui/Reveal'
import Section from '@/components/ui/Section'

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

/** React Bits' SpotlightCard re-skinned to the site's white card surface (its light theme, tinted by the --spotlight-card-surface variable). */
const SURFACE = { '--spotlight-card-surface': '#ffffff' } as CSSProperties
const SPOTLIGHT = { spotlightColor: '#000000', intensity: 0.16, spotlightSize: 280, softness: 0.75, borderGlow: 0.75, theme: 'light' } as const

/**
 * Home: the security practices as one structured panel: a header and a grid of eight practices, each with its
 * own icon.
 */
export default function WhyUs() {
  return (
    <Section tone="deep">
      <Reveal distance={18}>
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
                className="group flex items-center gap-3.5 rounded-xl px-3 py-3 transition-colors duration-200 hover:bg-black/[0.03]"
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-ash text-fg ring-1 ring-inset ring-line transition-colors duration-200 group-hover:bg-line-subtle">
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
