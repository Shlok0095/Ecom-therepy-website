'use client'

import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

import SiteImage from '@/components/media/SiteImage'
import GlareHover from '@/components/reactbits/GlareHover'
import ItemCard from '@/components/solutions/ItemCard'
import SolutionEnquiry from '@/components/solutions/SolutionEnquiry'
import SolutionHero from '@/components/solutions/SolutionHero'
import SolutionIcon from '@/components/solutions/SolutionIcon'
import { IconTile } from '@/components/ui/Card'
import Reveal from '@/components/ui/Reveal'
import Section from '@/components/ui/Section'
import SectionHeading from '@/components/ui/SectionHeading'
import SectionLabel from '@/components/ui/SectionLabel'
import { solutionImageId } from '@/lib/images'
import { solutionGroups, type SolutionGroup } from '@/lib/solutions'

/**
 * Column spans for a card on the six-column desktop grid, so every row is full: three across when the count allows,
 * and when it does not (5, 7, 8...) the last two or four cards are widened to two across. On the two-column tablet
 * grid an odd last card spans both columns.
 */
function spanFor(i: number, n: number): string {
  const rest = n % 3
  const wide = rest === 2 ? 2 : rest === 1 && n >= 4 ? 4 : 0
  const lg = i >= n - wide && wide > 0 ? 'lg:col-span-3' : 'lg:col-span-2'
  const sm = n % 2 === 1 && i === n - 1 ? 'sm:col-span-2' : ''
  return `${sm} ${lg}`
}

/**
 * One solution group, in one consistent order: hero (promise, enquiry, photo), the facilities it covers as cards,
 * roles and skills (staffing only), how it works beside a second photo, the other groups, and the enquiry band.
 * All of the copy is in lib/solutions.ts.
 */
export default function SolutionDetail({ group }: { group: SolutionGroup }) {
  const others = solutionGroups.filter((g) => g.slug !== group.slug)
  const hasRoles = !!group.roles
  const stepsTone = hasRoles ? 'base' : 'deep'

  return (
    <article>
      <SolutionHero group={group} />

      <Section id="offerings" tone="base" className="scroll-mt-24 py-16 md:py-20">
        <SectionHeading label={group.title} title={group.itemsHeading + '.'}>
          {group.items.length} {group.items.length === 1 ? 'facility' : 'facilities'}, each scoped to your requirements.
        </SectionHeading>
        <Reveal stagger={0.06} distance={20} role="list" className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
          {group.items.map((item, i) => (
            <ItemCard key={item.id} item={item} className={spanFor(i, group.items.length)} />
          ))}
        </Reveal>
      </Section>

      {group.roles && (
        <Section id="roles" tone="deep" className="scroll-mt-24 py-16 md:py-20">
          <SectionHeading label="Roles" title="Experts, ready when you need them.">
            Add any of these to your team, singly or together.
          </SectionHeading>
          <Reveal stagger={0.06} distance={18} role="list" className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {group.roles.map((r) => (
              <div key={r.title} role="listitem" data-testid="solution-role" className="border-t border-line pt-6">
                <IconTile>
                  <SolutionIcon name={r.icon} />
                </IconTile>
                <h3 className="mt-5 text-base font-semibold text-fg">{r.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-fg-muted">{r.text}</p>
              </div>
            ))}
          </Reveal>

          {group.skills && (
            <Reveal stagger={0.08} distance={16} className="mt-14 grid gap-10 md:grid-cols-3">
              {group.skills.map((s) => (
                <div key={s.group}>
                  <SectionLabel>{s.group}</SectionLabel>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {s.names.map((n) => (
                      <li
                        key={n}
                        className="rounded-full bg-ash px-3.5 py-1.5 text-xs font-medium text-fg-body ring-1 ring-inset ring-line"
                      >
                        {n}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </Reveal>
          )}
        </Section>
      )}

      <Section id="process" tone={stepsTone} className="scroll-mt-24 py-16 md:py-20">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal distance={24} duration={0.9} className="lg:col-span-5">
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
                id={solutionImageId(group.slug, 2)}
                aspect="4 / 5"
                sizes="(max-width: 1024px) 100vw, 460px"
                className="w-full"
              />
            </GlareHover>
          </Reveal>

          <div className="lg:col-span-7">
            <SectionHeading label="How it works" title={group.stepsHeading + '.'} />
            <Reveal stagger={0.08} distance={16} role="list" className="mt-10 divide-y divide-line border-y border-line">
              {group.steps.map((step, i) => (
                <div key={step.title} role="listitem" data-testid="solution-step" className="flex gap-5 py-5">
                  <span className="pt-0.5 text-sm font-semibold tabular-nums text-violet-soft">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h3 className="text-base font-semibold text-fg">{step.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-fg-muted">{step.text}</p>
                  </div>
                </div>
              ))}
            </Reveal>
          </div>
        </div>
      </Section>

      <Section tone={hasRoles ? 'deep' : 'base'} className="py-14 md:py-16">
        <Reveal distance={14}>
          <SectionLabel>More from Ecom Therapy</SectionLabel>
        </Reveal>
        <Reveal
          distance={16}
          className="mt-4 max-w-3xl divide-y divide-line overflow-hidden rounded-2xl border border-line bg-charcoal/60"
        >
          {others.map((g) => (
            <Link
              key={g.slug}
              href={`/solutions/${g.slug}`}
              className="group flex items-center gap-4 px-5 py-4 transition-colors duration-200 hover:bg-slate/70 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-violet-soft"
            >
              <IconTile className="h-9 w-9 rounded-lg">
                <SolutionIcon name={g.icon} />
              </IconTile>
              <span className="min-w-0 flex-1">
                <span className="block text-[0.95rem] font-medium text-fg transition-colors group-hover:text-violet-soft">{g.title}</span>
                <span className="mt-0.5 block text-sm leading-snug text-fg-muted">{g.short}</span>
              </span>
              <ArrowUpRight
                className="h-4 w-4 shrink-0 text-fg-dim transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-violet-soft"
                aria-hidden
              />
            </Link>
          ))}
        </Reveal>
      </Section>

      <SolutionEnquiry group={group} />
    </article>
  )
}
