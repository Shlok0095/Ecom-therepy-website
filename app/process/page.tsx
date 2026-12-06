import type { Metadata } from 'next'

import StageGallery from '@/components/process/StageGallery'
import Timeline, { type ProcessStep } from '@/components/process/Timeline'
import CtaBand from '@/components/site/CtaBand'
import PageHero from '@/components/ui/PageHero'

export const metadata: Metadata = {
  title: 'Process',
  alternates: { canonical: '/process' },
  description:
    'A transparent, milestone-driven delivery process with working software at the end of every sprint.',
}

const steps: ProcessStep[] = [
  {
    duration: 'Week 1',
    title: 'Discovery & Scoping',
    desc: 'We review your requirements, codebase and infrastructure, working from stated goals and constraints.',
    deliverables: [
      'Technical requirements document',
      'Architecture options & trade-offs',
      'Stack recommendation',
      'Timeline & cost estimate',
    ],
  },
  {
    duration: 'Week 1–2',
    title: 'Architecture & Design',
    desc: 'System design, data model, API contracts and wireframes agreed before production code starts.',
    deliverables: [
      'System architecture diagram',
      'Database schema',
      'API contract (OpenAPI)',
      'Figma wireframes / design system',
    ],
  },
  {
    duration: 'Week 2 → Launch',
    title: 'Agile Engineering',
    desc: 'Two-week sprints, each closed with a demo. Code is reviewed, tested and deployed to staging continuously.',
    deliverables: [
      'Working software every sprint',
      'Unit + integration test suite',
      'Staging environment',
      'Weekly async progress reports',
    ],
  },
  {
    duration: 'Pre-Launch',
    title: 'QA, Security & Performance',
    desc: 'Automated E2E tests, load testing to 10× expected traffic, OWASP checks and Lighthouse scores verified before go-live.',
    deliverables: [
      'Playwright / Cypress test suite',
      'Load test report',
      'Security audit findings',
      'Core Web Vitals sign-off',
    ],
  },
  {
    duration: 'Ongoing',
    title: 'Launch & Iteration',
    desc: 'We deploy, monitor and support, with an optional retainer for fixes, iterations and scaling.',
    deliverables: [
      'Production deployment',
      'Observability stack (logs, metrics, alerts)',
      'Runbook & documentation',
      'Retainer SLA (optional)',
    ],
  },
]

export default function ProcessPage() {
  return (
    <>
      <PageHero
        label="Process"
        title="A clear process, start to launch."
        description="Milestone-driven, with working software at the end of every sprint."
      />
      <StageGallery />
      <Timeline steps={steps} />
      <CtaBand
        label="Next step"
        title="Ready to start building?"
        primaryLabel="Kick off a project"
      />
    </>
  )
}
