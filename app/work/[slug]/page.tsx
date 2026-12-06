import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { Button } from '@/components/ui/Button'
import PageHero from '@/components/ui/PageHero'

const projectTypesSlugs = [
  'saas-platforms',
  'ai-ml-products',
  'enterprise-software',
  'cloud-infrastructure',
  'mobile-applications',
  'security-qa',
]

type PageProps = { params: { slug: string } }

export const metadata: Metadata = { title: 'Case studies coming soon' }

// Unknown slugs answer with a real 404 status.
export const dynamicParams = false

export function generateStaticParams() {
  return projectTypesSlugs.map((slug) => ({ slug }))
}

export default function WorkSlugPage({ params }: PageProps) {
  if (!projectTypesSlugs.includes(params.slug)) notFound()

  return (
    <PageHero
      label="Work"
      title="Case studies coming soon"
      description="We are documenting our project work. In the meantime, get in touch and we will walk you through our approach."
      className="min-h-[80vh]"
    >
      <div className="flex flex-wrap gap-4">
        <Button href="/contact" variant="primary" size="lg">
          Start a conversation
        </Button>
        <Button href="/work" variant="secondary" size="lg">
          ← Back to what we build
        </Button>
      </div>
    </PageHero>
  )
}
