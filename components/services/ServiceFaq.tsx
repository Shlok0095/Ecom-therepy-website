'use client'

import FaqAccordion from '@/components/ui/FaqAccordion'
import Reveal from '@/components/ui/Reveal'
import Section from '@/components/ui/Section'
import SectionHeading from '@/components/ui/SectionHeading'
import type { ServiceItem } from '@/lib/content'
import { faqsFor } from '@/lib/service-guide'

/** This service's questions (prices and timelines filled from the pricing data), in the shared accordion. */
export default function ServiceFaq({ service }: { service: ServiceItem }) {
  const faqs = faqsFor(service.slug)
  if (faqs.length === 0) return null

  return (
    <Section id="faq" tone="base" className="scroll-mt-24 py-16 md:py-20">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-4">
          <SectionHeading label="FAQ" title="Questions, answered.">
            The things people usually ask first about {service.title.toLowerCase()}.
          </SectionHeading>
        </div>
        <Reveal distance={16} className="lg:col-span-8">
          <FaqAccordion items={faqs} />
        </Reveal>
      </div>
    </Section>
  )
}
