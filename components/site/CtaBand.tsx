'use client'

import { Button } from '@/components/ui/Button'
import Container from '@/components/ui/Container'
import Reveal from '@/components/ui/Reveal'
import SectionLabel from '@/components/ui/SectionLabel'
import { SITE } from '@/lib/site'

type CtaBandProps = {
  label?: string
  title?: string
  description?: string
  primaryLabel?: string
  primaryHref?: string
}

/** Closing call-to-action used at the bottom of the main pages: the one violet-tinted panel on a dark page. */
export default function CtaBand({
  label = 'Contact',
  title = 'Share your requirements, timeline, and constraints.',
  description = 'We will respond with a clear next step.',
  primaryLabel = 'Get in touch',
  primaryHref = '/contact',
}: CtaBandProps) {
  return (
    <section className="relative bg-graphite py-20 md:py-24">
      <Container>
        <Reveal distance={24}>
          <div className="relative overflow-hidden rounded-3xl border border-violet-soft/20 bg-[linear-gradient(125deg,#2b2266_0%,#1d2037_52%,#161a2a_100%)] px-7 py-12 shadow-lift md:px-14 md:py-14">
            {/* quiet decorative rings, echoing the hero's discs */}
            <div
              aria-hidden
              className="pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full border border-white/[0.07] bg-gradient-to-br from-violet-soft/[0.14] to-transparent"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-40 right-1/3 h-72 w-72 rounded-full border border-white/[0.05]"
            />
            <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-xl">
                <SectionLabel>{label}</SectionLabel>
                <h2 className="mt-4 text-balance text-fluid-h2 text-fg">{title}</h2>
                <p className="mt-3 text-fluid-lead text-fg-muted">{description}</p>
              </div>
              <div className="flex flex-col items-start gap-3 lg:items-end">
                <Button href={primaryHref} variant="primary" size="lg">
                  {primaryLabel}
                </Button>
                <Button href={`mailto:${SITE.email}`} variant="ghost">
                  {SITE.email}
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
