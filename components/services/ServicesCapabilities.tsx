'use client'

import { Brain, Cloud, Code2, ShieldCheck, type LucideIcon } from 'lucide-react'

import { IconTile } from '@/components/ui/Card'
import Reveal from '@/components/ui/Reveal'
import Section from '@/components/ui/Section'
import SectionHeading from '@/components/ui/SectionHeading'

/**
 * The capabilities behind the nine services, grouped by what they are for. This is deliberately not a second
 * grid of service cards: it names the engineering the team covers, using the tools already named on the service
 * pages. Each service has its own page, reached from the carousel above.
 */
const AREAS: { icon: LucideIcon; title: string; text: string; tools: string[] }[] = [
  {
    icon: Code2,
    title: 'Design and product engineering',
    text: 'Research and interfaces first, then the websites, SaaS platforms, custom software and mobile apps built from them.',
    tools: ['React', 'Next.js', 'TypeScript', 'React Native'],
  },
  {
    icon: Cloud,
    title: 'Cloud and delivery',
    text: 'Production environments defined as code, released through automated pipelines and supported after launch.',
    tools: ['AWS', 'Terraform', 'Kubernetes', 'CI/CD'],
  },
  {
    icon: ShieldCheck,
    title: 'Quality and security',
    text: 'End-to-end and load testing with OWASP-aligned reviews, built in at every layer.',
    tools: ['Playwright', 'Cypress', 'OWASP'],
  },
  {
    icon: Brain,
    title: 'Data and AI',
    text: 'LLM integrations, retrieval pipelines and ML-powered APIs, productionised with evaluation and monitoring.',
    tools: ['LLMs', 'RAG', 'PyTorch'],
  },
]

export default function ServicesCapabilities() {
  return (
    <Section tone="base">
      <SectionHeading label="Capabilities" title="What the team covers.">
        Four areas of engineering, from the first prototype to production support.
      </SectionHeading>

      <Reveal stagger={0.08} distance={22} className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {AREAS.map(({ icon: Icon, title, text, tools }) => (
          <div key={title} className="border-t border-line pt-6">
            <IconTile>
              <Icon strokeWidth={1.5} aria-hidden />
            </IconTile>
            <h3 className="mt-5 text-lg font-semibold leading-snug text-fg">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-fg-muted">{text}</p>
            <ul className="mt-4 flex flex-wrap gap-1.5">
              {tools.map((t) => (
                <li
                  key={t}
                  className="rounded-full border border-white/[0.07] bg-white/[0.04] px-3 py-1 text-xs font-medium text-fg-muted"
                >
                  {t}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Reveal>
    </Section>
  )
}
