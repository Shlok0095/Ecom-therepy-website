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
import { serviceWhatsAppMessage, whatsappHref } from '@/lib/contact'
import type { ServiceItem } from '@/lib/content'
import { serviceImageId } from '@/lib/images'
import { gstLabel, startingPriceLabel } from '@/lib/pricing'
import { getServiceGuide } from '@/lib/service-guide'
import { getServiceDetails } from '@/lib/service-details'
import { specialismsFor } from '@/lib/specialisms'

const SECTIONS = [
  { href: '#overview', label: 'Overview' },
  { href: '#specialisms', label: 'Specialisms' },
  { href: '#packages', label: 'Packages & pricing' },
  { href: '#process', label: 'How it works' },
  { href: '#faq', label: 'FAQ' },
]

/**
 * Top of a service page: the service name and one-line promise, its starting price, the two ways to enquire
 * (WhatsApp with this service's message already written, or the form with the service preselected), and its photo.
 */
export default function ServiceHero({ service }: { service: ServiceItem }) {
  const details = getServiceDetails(service.slug)
  const guide = getServiceGuide(service.slug)
  const price = startingPriceLabel(service.slug)

  return (
    <section className="relative isolate overflow-hidden border-b border-line pb-14 pt-36 md:pb-16 md:pt-40">
      <PageBackdrop />
      <Container className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6">
          <Reveal distance={12} duration={0.6} trigger="mount">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-medium text-fg-muted transition-colors hover:text-fg"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden /> All services
            </Link>
          </Reveal>
          <Reveal trigger="mount" delay={0.1} distance={18} className="mt-6">
            <SectionLabel>
              Service {service.number}
              {details ? ` · ${details.category}` : ''}
            </SectionLabel>
            <h1 className="mt-4 text-balance text-fluid-h1 text-fg">{service.title}</h1>
            <p className="mt-5 max-w-xl text-fluid-lead text-fg-muted">{service.short}</p>

            {price && (
              <div className="mt-7 inline-flex flex-wrap items-baseline gap-x-3 gap-y-1 rounded-2xl border border-line-strong bg-charcoal/80 px-5 py-3.5 shadow-card">
                <span className="text-xs font-medium uppercase tracking-[0.14em] text-fg-muted">Starting at</span>
                <span data-testid="hero-price" className="text-2xl font-semibold tracking-tight text-fg">
                  {price}
                </span>
                <span className="text-xs text-fg-muted">{gstLabel()}. Final quotation depends on your requirements.</span>
              </div>
            )}

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Button href={whatsappHref(serviceWhatsAppMessage(service.title))} variant="primary" size="lg" data-testid="hero-whatsapp">
                {guide?.enquiry.cta ?? `Enquire About ${service.title}`}
              </Button>
              <Button href={`/contact?service=${service.slug}`} variant="secondary" size="lg" data-testid="hero-quote">
                Request a quote
              </Button>
            </div>

            <nav aria-label="On this page" className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {SECTIONS.filter((s) => s.href !== '#specialisms' || specialismsFor(service.slug).length > 0).map((s) => (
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
              id={serviceImageId(service.slug, 1)}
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
