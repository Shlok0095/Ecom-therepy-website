'use client'

import FaqAccordion, { type FaqEntry } from '@/components/ui/FaqAccordion'
import Reveal from '@/components/ui/Reveal'
import Section from '@/components/ui/Section'
import SectionHeading from '@/components/ui/SectionHeading'

/** Questions about pricing, timelines, ownership, support and getting started. Items come from lib/faq.ts. */
export default function HomeFaq({ items }: { items: FaqEntry[] }) {
  return (
    <Section tone="base">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-4">
          <SectionHeading label="FAQ" title="Common questions.">
            Straight answers on pricing, timelines, ownership and support.
          </SectionHeading>
        </div>
        <Reveal distance={16} className="lg:col-span-8">
          <FaqAccordion items={items} />
        </Reveal>
      </div>
    </Section>
  )
}
