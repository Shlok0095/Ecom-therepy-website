'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

import SiteImage from '@/components/media/SiteImage'
import SolutionIcon from '@/components/solutions/SolutionIcon'
import { Button } from '@/components/ui/Button'
import Card, { IconTile } from '@/components/ui/Card'
import Reveal from '@/components/ui/Reveal'
import Section from '@/components/ui/Section'
import SectionHeading from '@/components/ui/SectionHeading'
import { solutionImageId } from '@/lib/images'
import { solutionGroups } from '@/lib/solutions'

/** Five cards on a six-column grid: three across, then two wider ones, so the rows stay flush. */
const SPAN = ['lg:col-span-2', 'lg:col-span-2', 'lg:col-span-2', 'lg:col-span-3', 'lg:col-span-3']

/**
 * Home: "Beyond custom software", the five solution groups (lib/solutions.ts) as photo cards, each with a few of
 * its facilities and a link to its page. The full list of facilities is on /solutions.
 */
export default function Offerings() {
  return (
    <Section tone="base" divider>
      <SectionHeading label="Solutions" title="Beyond custom software.">
        Marketing, data, messaging, industry systems and extra engineers, from the same team.
      </SectionHeading>

      <Reveal stagger={0.08} distance={22} role="list" className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
        {solutionGroups.map((g, i) => (
          <Card
            as={Link}
            key={g.slug}
            href={`/solutions/${g.slug}`}
            role="listitem"
            interactive
            data-testid="offering-card"
            className={`group flex flex-col overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-soft ${SPAN[i] ?? ''} ${i === solutionGroups.length - 1 && solutionGroups.length % 2 === 1 ? 'sm:col-span-2' : ''}`}
          >
            <SiteImage
              id={solutionImageId(g.slug, 1)}
              alt=""
              aspect="16 / 9"
              sizes="(min-width: 1024px) 40vw, (min-width: 640px) 50vw, 100vw"
              vignette={false}
            />
            <div className="flex flex-1 flex-col p-6">
              <div className="flex min-h-[3.25rem] items-center gap-3.5">
                <IconTile className="h-10 w-10 rounded-lg">
                  <SolutionIcon name={g.icon} />
                </IconTile>
                <h3 className="text-lg font-semibold leading-snug text-fg">{g.title}</h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-fg-muted">{g.short}</p>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {g.items.slice(0, 4).map((item) => (
                  <li key={item.id} className="rounded-full border border-line bg-ash px-2.5 py-1 text-xs font-medium text-fg-muted">
                    {item.title}
                  </li>
                ))}
                {g.items.length > 4 && (
                  <li className="rounded-full px-2.5 py-1 text-xs font-medium text-fg-muted">+{g.items.length - 4} more</li>
                )}
              </ul>
              <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-medium text-fg">
                Explore
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none"
                  aria-hidden
                />
              </span>
            </div>
          </Card>
        ))}
      </Reveal>

      <Reveal distance={14} className="mt-10 flex justify-center">
        <Button href="/solutions" variant="secondary" size="lg">
          See every solution
        </Button>
      </Reveal>
    </Section>
  )
}
