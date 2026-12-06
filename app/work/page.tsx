import type { Metadata } from 'next'

import CtaBand from '@/components/site/CtaBand'
import PageHero from '@/components/ui/PageHero'
import type { ProjectType } from '@/components/work/WorkCard'
import WorkGrid from '@/components/work/WorkGrid'
import { serviceImageId } from '@/lib/images'

export const metadata: Metadata = {
  title: 'Work',
  alternates: { canonical: '/work' },
  description:
    'The kinds of projects we take on: SaaS platforms, AI products, enterprise software, cloud infrastructure, mobile apps, and security engagements.',
}

const projectTypes: ProjectType[] = [
  {
    category: 'SaaS Platforms',
    image: serviceImageId('web-applications', 2),
    description: 'Multi-tenant web apps with billing, role-based access, admin dashboards and real-time features.',
    examples: [
      'Operations management tools',
      'Team collaboration platforms',
      'Client portals',
      'Reporting & analytics dashboards',
    ],
  },
  {
    category: 'AI & ML Products',
    image: serviceImageId('ai-ml-solutions', 2),
    description: 'LLM assistants, RAG search, anomaly detection and computer-vision pipelines inside your product.',
    examples: [
      'AI-powered search & Q&A',
      'Document intelligence tools',
      'Predictive dashboards',
      'Recommendation engines',
    ],
  },
  {
    category: 'Enterprise Software',
    image: serviceImageId('software-development', 2),
    description: 'Custom business software that replaces spreadsheets and manual workflows.',
    examples: ['ERP & workflow systems', 'Inventory management', 'CRM customisations', 'Finance & reporting tools'],
  },
  {
    category: 'Cloud Infrastructure',
    image: serviceImageId('devops-cloud', 2),
    description: 'Production-grade AWS and GCP: containers, auto-scaling, observability and zero-downtime deploys.',
    examples: ['Kubernetes clusters', 'Serverless architectures', 'Data pipelines', 'Disaster recovery setups'],
  },
  {
    category: 'Mobile Applications',
    image: serviceImageId('mobile-apps', 2),
    description: 'iOS and Android apps in React Native or Flutter, with offline support and in-app payments.',
    examples: ['Consumer apps', 'Field service tools', 'Marketplace apps', 'IoT companion apps'],
  },
  {
    category: 'Security & QA Engagements',
    image: serviceImageId('qa-security', 2),
    description: 'Standalone security audits, penetration tests and automated test suites.',
    examples: ['OWASP penetration tests', 'Automated E2E test suites', 'Load & stress testing', 'Code security reviews'],
  },
]

export default function WorkPage() {
  return (
    <>
      <PageHero
        label="Work"
        title="Types of projects we take on."
        description="From greenfield SaaS to cloud migrations and security audits."
      />
      <WorkGrid projects={projectTypes} />
      <CtaBand
        label="Start a project"
        title="Have a project in mind?"
        description="Describe what you need and we will reply with an approach and estimate."
        primaryLabel="Start a conversation"
      />
    </>
  )
}
