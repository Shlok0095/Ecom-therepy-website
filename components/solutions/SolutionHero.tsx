'use client'

import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

import SiteImage from '@/components/media/SiteImage'
import TiltedCard from '@/components/reactbits/TiltedCard'
import { Button } from '@/components/ui/Button'
import Container from '@/components/ui/Container'
import PageBackdrop from '@/components/ui/PageBackdrop'
import Reveal from '@/components/ui/Reveal'
import SectionLabel from '@/components/ui/SectionLabel'
import { solutionWhatsAppMessage, whatsappHref } from '@/lib/contact'
import { solutionImageId } from '@/lib/images'
import type { SolutionGroup } from '@/lib/solutions'

/**
 * Top of a solution page: title and one-line promise, the two ways to enquire (WhatsApp with the message already
 * written, or the form with the topic preselected), links to the page's sections, and its photo. Same layout as a
 * service page's hero, minus the price: these are quoted to your requirements.
 */
export default function SolutionHero({ group }: { group: SolutionGroup }) {
  const sections = [
    { href: '#offerings', label: group.itemsHeading },
    ...(group.roles ? [{ href: '#roles', label: 'Roles' }] : []),
    { href: '#process', label: group.stepsHeading },
    { href: '#enquire', label: 'Enquire' },
  ]

  return (
    <section className="relative isolate overflow-hidden border-b border-line pb-14 pt-36 md:pb-16 md:pt-40">
      <PageBackdrop />
      <Container className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6">
          <Reveal distance={12} duration={0.6} trigger="mount">
            <Link
              href="/solutions"
              className="inline-flex items-center gap-2 text-sm font-medium text-fg-muted transition-colors hover:text-fg"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden /> All solutions
            </Link>
          </Reveal>
          <Reveal trigger="mount" delay={0.1} distance={18} className="mt-6">
            <SectionLabel>Solution {group.number}</SectionLabel>
            <h1 className="mt-4 text-balance text-fluid-h1 text-fg">{group.title}</h1>
            <p className="mt-5 max-w-xl text-fluid-lead text-fg-muted">{group.short}</p>
            <p className="mt-4 max-w-xl text-[0.95rem] leading-relaxed text-fg-muted">{group.intro}</p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Button href={whatsappHref(solutionWhatsAppMessage(group.title))} variant="primary" size="lg" data-testid="hero-whatsapp">
                Enquire about {group.title}
              </Button>
              <Button href={`/contact?service=${group.slug}`} variant="secondary" size="lg" data-testid="hero-quote">
                Request a quote
              </Button>
            </div>

            <nav aria-label="On this page" className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {sections.map((s) => (
                <a key={s.href} href={s.href} className="text-fg-muted underline-offset-4 transition-colors hover:text-fg hover:underline">
                  {s.label}
                </a>
              ))}
            </nav>
          </Reveal>
        </div>

        <div className="lg:col-span-6">
          <TiltedCard
            containerWidth="100%"
            containerHeight="auto"
            imageWidth="100%"
            imageHeight="100%"
            rotateAmplitude={6}
            scaleOnHover={1.02}
            glare={0.22}
            shadow={0.5}
            parallax={0.4}
            radius={22}
            perspective={1200}
            showTooltip={false}
            gyroscope={false}
            introDelay={80}
            style={{ aspectRatio: '16 / 11', height: 'auto' }}
          >
            <SiteImage
              id={solutionImageId(group.slug, 1)}
              priority
              aspect="auto"
              position="center"
              sizes="(max-width: 1024px) 100vw, 600px"
              className="absolute inset-0"
            />
          </TiltedCard>
        </div>
      </Container>
    </section>
  )
}
