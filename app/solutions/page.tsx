import type { Metadata } from 'next'

import SolutionsIndex from '@/components/solutions/SolutionsIndex'
import CtaBand from '@/components/site/CtaBand'
import PageHero from '@/components/ui/PageHero'
import { solutionGroups } from '@/lib/solutions'

export const metadata: Metadata = {
  title: 'Solutions: Marketing, Data, Messaging, Industry Software & Staffing',
  description:
    'Digital marketing, data engineering and analytics, WhatsApp and business messaging automation, industry software and IT staff augmentation, quoted to your requirements.',
  alternates: { canonical: '/solutions' },
}

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        label="Solutions"
        title="More than software: everything around your business."
        description="Marketing, data, messaging, industry systems and extra engineers, quoted to your requirements."
        className="pb-10 md:pb-12"
      >
        <nav aria-label="Solution groups" className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
          {solutionGroups.map((g) => (
            <a key={g.slug} href={`#${g.slug}`} className="text-fg-muted underline-offset-4 transition-colors hover:text-fg hover:underline">
              {g.title}
            </a>
          ))}
        </nav>
      </PageHero>
      <SolutionsIndex />
      <CtaBand
        label="Solutions"
        title="Looking for something specific?"
        description="Tell us what you want to run, and we will reply with a clear next step and a quotation."
        primaryLabel="Request a quote"
      />
    </>
  )
}
