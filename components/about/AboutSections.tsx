'use client'

import { CheckCircle2, Code2, Lightbulb, ShieldCheck, Users } from 'lucide-react'

import SiteImage from '@/components/media/SiteImage'
import { IconTile } from '@/components/ui/Card'
import Reveal from '@/components/ui/Reveal'
import Section from '@/components/ui/Section'
import SectionHeading from '@/components/ui/SectionHeading'

const principles = [
  {
    icon: Code2,
    title: 'Engineering first',
    body: 'Clean architecture, tested code and thorough documentation, built to be maintained and handed over.',
  },
  {
    icon: ShieldCheck,
    title: 'Security by default',
    body: 'Secure coding, OWASP compliance, dependency scanning and penetration testing from day one.',
  },
  {
    icon: Users,
    title: 'Operational transparency',
    body: 'You own the repository, infrastructure and data. Progress is shared openly and billing stays predictable.',
  },
  {
    icon: Lightbulb,
    title: 'Outcomes over output',
    body: 'We measure success by uptime, adoption and value delivered, not activity.',
  },
]

const commitments = ['We do not outsource core delivery', 'We do not compromise on security', 'We do not lock you into proprietary platforms']

export function Mission() {
  return (
    <Section tone="base">
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <SectionHeading label="Our mission" title="Engineering quality, treated as non-negotiable." />
          <Reveal distance={18} delay={0.1} className="mt-6">
            <p className="text-fluid-lead text-fg-muted">
              Too many businesses run on fragile, outdated or insecure software. We apply consistent engineering
              discipline to every engagement, whether it is a first product or a legacy replacement.
            </p>
            <ul className="mt-6 space-y-3">
              {commitments.map((c) => (
                <li key={c} className="flex items-start gap-3 text-[0.9375rem] text-fg-muted">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-cyan" strokeWidth={1.75} aria-hidden />
                  {c}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal distance={24} duration={0.9} className="lg:col-span-5 lg:col-start-8">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-line shadow-lift sm:aspect-[5/4] lg:aspect-[4/5]">
            <SiteImage
              id="about-team"
              aspect="auto"
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="absolute inset-0"
            />
          </div>
        </Reveal>
      </div>
    </Section>
  )
}

const workspace = [
  { id: 'about-workspace', caption: 'Focused engineering, documented and maintainable.' },
  { id: 'about-review', caption: 'Every change is reviewed and tested before it ships.' },
] as const

/** Two photographs of how the work is done, with a line each that restates a practice the site already states. */
export function Workspace() {
  return (
    <Section tone="base" className="py-16 md:py-20">
      <SectionHeading label="Day to day" title="Calm, careful engineering." />
      <Reveal stagger={0.1} distance={22} role="list" className="mt-10 grid gap-5 md:grid-cols-2">
        {workspace.map((w) => (
          <figure key={w.id} role="listitem" className="overflow-hidden rounded-2xl border border-line bg-charcoal shadow-card">
            <SiteImage id={w.id} aspect="16 / 10" sizes="(max-width: 768px) 100vw, 600px" className="w-full" />
            <figcaption className="px-5 py-4 text-sm text-fg-muted">{w.caption}</figcaption>
          </figure>
        ))}
      </Reveal>
    </Section>
  )
}

export function Principles() {
  return (
    <Section tone="deep">
      <SectionHeading label="Principles" title="How we work." />
      <Reveal stagger={0.08} distance={22} className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {principles.map(({ icon: Icon, title, body }, i) => (
          <div key={title} className="border-t border-line pt-6">
            <div className="flex items-center justify-between">
              <IconTile>
                <Icon strokeWidth={1.6} aria-hidden />
              </IconTile>
              <span aria-hidden className="text-sm font-medium tabular-nums text-fg-dim">
                {String(i + 1).padStart(2, '0')}
              </span>
            </div>
            <h3 className="mt-5 text-base font-semibold text-fg">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-fg-muted">{body}</p>
          </div>
        ))}
      </Reveal>
    </Section>
  )
}
