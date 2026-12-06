'use client'

import SiteImage from '@/components/media/SiteImage'
import GlareHover from '@/components/reactbits/GlareHover'
import Reveal from '@/components/ui/Reveal'
import Section from '@/components/ui/Section'
import SectionHeading from '@/components/ui/SectionHeading'
import { DELIVERY_STAGES } from '@/lib/process-stages'

/**
 * The six stages of a project at a glance (Strategy → Design → Development → Testing → Deployment → Support), each
 * with a photograph of that kind of work. The detailed steps and deliverables follow in the timeline below.
 */
export default function StageGallery() {
  return (
    <Section tone="deep" className="py-16 md:py-20">
      <SectionHeading label="Overview" title="From first idea to ongoing support.">
        Six stages, the same on every project.
      </SectionHeading>

      <Reveal stagger={0.08} distance={22} role="list" className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {DELIVERY_STAGES.map((stage, i) => (
          <article
            key={stage.id}
            role="listitem"
            data-testid="stage-card"
            className="group overflow-hidden rounded-2xl border border-line bg-charcoal shadow-card transition-[transform,border-color] duration-300 ease-out hover:-translate-y-1 hover:border-violet-soft/35 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
          >
            <div className="relative">
              <GlareHover width="100%" height="auto" borderRadius="0px" background="#ffffff" glareOpacity={0.2} className="w-full">
                <SiteImage
                  id={stage.image}
                  aspect="16 / 10"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
                  className="w-full"
                  imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />
              </GlareHover>
              <span
                aria-hidden
                className="pointer-events-none absolute left-4 top-4 grid h-9 w-9 place-items-center rounded-full border border-line bg-white/90 text-sm font-semibold tabular-nums text-fg backdrop-blur"
              >
                {i + 1}
              </span>
            </div>
            <div className="p-5">
              <h3 className="text-base font-semibold text-fg">{stage.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-fg-muted">{stage.text}</p>
            </div>
          </article>
        ))}
      </Reveal>
    </Section>
  )
}
