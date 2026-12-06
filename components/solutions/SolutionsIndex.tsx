'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

import SiteImage from '@/components/media/SiteImage'
import GlareHover from '@/components/reactbits/GlareHover'
import SolutionIcon from '@/components/solutions/SolutionIcon'
import { Button } from '@/components/ui/Button'
import Reveal from '@/components/ui/Reveal'
import Section from '@/components/ui/Section'
import SectionLabel from '@/components/ui/SectionLabel'
import { solutionImageId } from '@/lib/images'
import { solutionGroups } from '@/lib/solutions'

/**
 * The /solutions index: one panel per group, alternating photo side and surface. Each shows what the group is, every
 * facility in it as a link to its card on the group page, and the way in. Reads lib/solutions.ts.
 */
export default function SolutionsIndex() {
  return (
    <>
      {solutionGroups.map((g, i) => {
        const flip = i % 2 === 1
        return (
          <Section
            key={g.slug}
            id={g.slug}
            tone={i % 2 === 0 ? 'base' : 'deep'}
            className="scroll-mt-24 py-16 md:py-20"
          >
            <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
              <Reveal distance={24} duration={0.9} className={`lg:col-span-5 ${flip ? 'lg:order-2' : ''}`}>
                <GlareHover
                  width="100%"
                  height="auto"
                  borderRadius="22px"
                  borderColor="rgba(0,0,0,0.08)"
                  background="#ffffff"
                  glareColor="#ffffff"
                  glareOpacity={0.22}
                  className="w-full shadow-lift"
                >
                  <SiteImage
                    id={solutionImageId(g.slug, 1)}
                    aspect="4 / 3"
                    sizes="(max-width: 1024px) 100vw, 480px"
                    className="w-full"
                  />
                </GlareHover>
              </Reveal>

              <div className={`lg:col-span-7 ${flip ? 'lg:order-1' : ''}`}>
                <Reveal distance={16}>
                  <SectionLabel>
                    Solution {g.number} · {g.items.length} facilities
                  </SectionLabel>
                  <h2 className="mt-4 text-balance text-fluid-h2 text-fg">{g.title}</h2>
                  <p className="mt-4 max-w-2xl text-fluid-lead text-fg-muted">{g.short}</p>
                </Reveal>

                <Reveal stagger={0.03} distance={10} role="list" className="mt-6 flex flex-wrap gap-2" data-testid="solution-chips">
                  {g.items.map((item) => (
                    <Link
                      key={item.id}
                      role="listitem"
                      href={`/solutions/${g.slug}#${item.id}`}
                      className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1.5 text-[0.8rem] font-medium text-fg-muted transition-colors duration-200 hover:border-line-hover hover:text-fg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-soft"
                    >
                      <SolutionIcon name={item.icon} className="h-3.5 w-3.5 text-fg-dim" />
                      {item.title}
                    </Link>
                  ))}
                </Reveal>

                <Reveal distance={14} delay={0.1} className="mt-8 flex flex-wrap items-center gap-3">
                  <Button href={`/solutions/${g.slug}`} variant="primary" size="md" data-testid="solution-explore">
                    Explore {g.title}
                    <ArrowRight className="h-4 w-4" aria-hidden />
                  </Button>
                  <Button href={`/contact?service=${g.slug}`} variant="secondary" size="md">
                    Request a quote
                  </Button>
                </Reveal>
              </div>
            </div>
          </Section>
        )
      })}
    </>
  )
}
