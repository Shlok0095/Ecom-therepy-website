'use client'

import Reveal from '@/components/ui/Reveal'
import Section from '@/components/ui/Section'

import WorkCard, { type ProjectType } from './WorkCard'

export default function WorkGrid({ projects }: { projects: ProjectType[] }) {
  return (
    <Section tone="base" className="py-16 md:py-20">
      <Reveal stagger={0.07} distance={24} className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <div key={p.category} className="group h-full">
            <WorkCard project={p} />
          </div>
        ))}
      </Reveal>
    </Section>
  )
}
