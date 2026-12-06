'use client'

import SectionHeading from '@/components/ui/SectionHeading'
import Section from '@/components/ui/Section'

import ServicesShowcase from './showcase/ServicesShowcase'

/**
 * Home: the services as a laptop whose display slides through a purpose-built interface for each of the nine. The
 * service data lives in lib/content and is shared with the dedicated /services pages, which are untouched; this
 * section only changes how the home page presents it.
 */
export default function Capabilities() {
  return (
    <Section tone="base">
      <SectionHeading label="Services" title="Integrated engineering from one team.">
        From frontend to cloud, with a single point of accountability.
      </SectionHeading>

      <ServicesShowcase />
    </Section>
  )
}
