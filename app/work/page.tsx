import type { Metadata } from 'next'

import CtaBand from '@/components/site/CtaBand'
import PageHero from '@/components/ui/PageHero'
import type { ProjectType } from '@/components/work/WorkCard'
import WorkGrid from '@/components/work/WorkGrid'

export const metadata: Metadata = {
  title: 'Work',
  description:
    'The kinds of projects we take on: SaaS platforms, AI products, enterprise software, cloud infrastructure, mobile apps, and security engagements.',
}

const projectTypes: ProjectType[] = [
  {
    category: 'SaaS Platforms',
    image: 'https://images.unsplash.com/photo-1533750349088-cd871a92f312?auto=format&fit=crop&w=1600&q=85',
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
    image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1600&q=85',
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
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1600&q=85',
    description: 'Custom business software that replaces spreadsheets and manual workflows.',
    examples: ['ERP & workflow systems', 'Inventory management', 'CRM customisations', 'Finance & reporting tools'],
  },
  {
    category: 'Cloud Infrastructure',
    image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=1600&q=85',
    description: 'Production-grade AWS and GCP: containers, auto-scaling, observability and zero-downtime deploys.',
    examples: ['Kubernetes clusters', 'Serverless architectures', 'Data pipelines', 'Disaster recovery setups'],
  },
  {
    category: 'Mobile Applications',
    image: 'https://images.unsplash.com/photo-1616348436168-de43ad0db179?auto=format&fit=crop&w=1600&q=85',
    description: 'iOS and Android apps in React Native or Flutter, with offline support and in-app payments.',
    examples: ['Consumer apps', 'Field service tools', 'Marketplace apps', 'IoT companion apps'],
  },
  {
    category: 'Security & QA Engagements',
    image: 'https://images.unsplash.com/photo-1614064641938-3bbee52942c7?auto=format&fit=crop&w=1600&q=85',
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
