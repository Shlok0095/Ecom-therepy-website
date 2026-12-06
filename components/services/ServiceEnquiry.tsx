'use client'

import { Phone } from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa'

import { Button } from '@/components/ui/Button'
import Container from '@/components/ui/Container'
import Reveal from '@/components/ui/Reveal'
import SectionLabel from '@/components/ui/SectionLabel'
import { PRIMARY_PHONE, serviceWhatsAppMessage, telHref, whatsappHref } from '@/lib/contact'
import type { ServiceItem } from '@/lib/content'
import { SITE } from '@/lib/site'
import { getServiceGuide } from '@/lib/service-guide'

/**
 * Closing enquiry band for one service. Three ways in, all carrying the service: WhatsApp with its message already
 * written, the enquiry form with the service preselected, and a call. Same look as the site's CtaBand.
 */
export default function ServiceEnquiry({ service }: { service: ServiceItem }) {
  const guide = getServiceGuide(service.slug)

  return (
    <section id="enquire" className="relative scroll-mt-24 bg-graphite py-20 md:py-24">
      <Container>
        <Reveal distance={24}>
          <div className="relative overflow-hidden rounded-3xl border border-line bg-[linear-gradient(125deg,#fafafa_0%,#f5f5f5_100%)] px-7 py-12 shadow-card md:px-14 md:py-14">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full border border-black/[0.06] bg-gradient-to-br from-black/[0.04] to-transparent"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-40 right-1/3 h-72 w-72 rounded-full border border-black/[0.05]"
            />
            <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-xl">
                <SectionLabel>Next step</SectionLabel>
                <h2 className="mt-4 text-balance text-fluid-h2 text-fg">Interested in {service.title}?</h2>
                <p className="mt-3 text-fluid-lead text-fg-muted">
                  Tell us what you need and we will reply with a clear next step. {SITE.responseTime}.
                </p>
              </div>
              <div className="flex flex-col items-start gap-3 lg:items-end">
                <Button
                  href={whatsappHref(serviceWhatsAppMessage(service.title))}
                  variant="primary"
                  size="lg"
                  data-testid="enquiry-whatsapp"
                >
                  <FaWhatsapp className="h-[18px] w-[18px]" aria-hidden />
                  {guide?.enquiry.cta ?? `Enquire About ${service.title}`}
                </Button>
                <Button href={`/contact?service=${service.slug}`} variant="secondary" size="lg" data-testid="enquiry-form">
                  Send an enquiry
                </Button>
                <Button href={telHref()} variant="ghost" data-testid="enquiry-call">
                  <Phone className="h-4 w-4" aria-hidden />
                  Or call {PRIMARY_PHONE.display}
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
