'use client'

import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa'

import { Button } from '@/components/ui/Button'
import Card, { IconTile } from '@/components/ui/Card'
import Reveal from '@/components/ui/Reveal'
import Section from '@/components/ui/Section'
import SectionHeading from '@/components/ui/SectionHeading'
import { CONTACT, GENERAL_WHATSAPP_MESSAGE, telHref, whatsappHref } from '@/lib/contact'
import { SITE } from '@/lib/site'
import { CALENDLY_BOOKING_URL } from '@/lib/social'

/**
 * Only things the site already states elsewhere: the reply time (lib/site), the sprint rhythm and load testing (Process
 * page) and the fixed quotation (the pricing notes). Nothing here is a new promise.
 */
const REASONS = [
  `A reply ${SITE.responseTime.replace(/^Within/, 'within')}`,
  'Two-week sprints, each closed with a working demo',
  'A fixed quotation once the scope is agreed',
  'Load-tested to 10× expected traffic before launch',
]

const linkClass = 'text-sm text-fg-muted underline-offset-4 transition-colors hover:text-fg hover:underline'

/** Home: the ways to reach us (call, WhatsApp, email, where we are based), with what to expect once you do. */
export default function ContactBlock() {
  return (
    <Section id="talk" tone="deep" className="scroll-mt-24">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <SectionHeading label="Contact" title="Ready to talk?">
            Share what you are building and we will reply with a clear next step.
          </SectionHeading>
          <Reveal stagger={0.07} distance={14} role="list" className="mt-8 space-y-3">
            {REASONS.map((r) => (
              <div key={r} role="listitem" className="flex items-start gap-3 text-[0.95rem] leading-relaxed text-fg-muted">
                <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                {r}
              </div>
            ))}
          </Reveal>
          <Reveal distance={14} delay={0.1} className="mt-8 flex flex-wrap items-center gap-3">
            <Button href="/contact" variant="primary" size="lg">
              Send an enquiry
            </Button>
            <Button href={CALENDLY_BOOKING_URL} variant="secondary" size="lg" data-testid="book-call">
              Book a call
            </Button>
          </Reveal>
        </div>

        <Reveal stagger={0.08} distance={20} role="list" className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
          <Card role="listitem" data-testid="contact-call" className="p-6">
            <IconTile>
              <Phone strokeWidth={1.5} aria-hidden />
            </IconTile>
            <h3 className="mt-5 text-base font-semibold text-fg">Call us</h3>
            <ul className="mt-2 space-y-1.5">
              {CONTACT.phones.map((p) => (
                <li key={p.tel}>
                  <a href={telHref(p.tel)} className={linkClass}>
                    {p.display}
                  </a>
                  <span className="ml-2 text-xs text-fg-muted">{p.label}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 flex items-center gap-2 text-xs text-fg-muted">
              <Clock className="h-3.5 w-3.5" aria-hidden />
              {SITE.responseTime}
            </p>
          </Card>

          <Card role="listitem" data-testid="contact-whatsapp" className="p-6">
            <IconTile>
              <FaWhatsapp aria-hidden />
            </IconTile>
            <h3 className="mt-5 text-base font-semibold text-fg">WhatsApp</h3>
            <p className="mt-2 text-sm leading-relaxed text-fg-muted">Message us your requirement and we will take it from there.</p>
            <a href={whatsappHref(GENERAL_WHATSAPP_MESSAGE)} className={`${linkClass} mt-3 inline-block`}>
              {CONTACT.whatsappDisplay}
            </a>
          </Card>

          <Card role="listitem" data-testid="contact-email" className="p-6">
            <IconTile>
              <Mail strokeWidth={1.5} aria-hidden />
            </IconTile>
            <h3 className="mt-5 text-base font-semibold text-fg">Email</h3>
            <p className="mt-2 text-sm leading-relaxed text-fg-muted">For briefs, documents and anything longer than a message.</p>
            <a href={`mailto:${SITE.email}`} className={`${linkClass} mt-3 inline-block`}>
              {SITE.email}
            </a>
          </Card>

          <Card role="listitem" data-testid="contact-based" className="p-6">
            <IconTile>
              <MapPin strokeWidth={1.5} aria-hidden />
            </IconTile>
            <h3 className="mt-5 text-base font-semibold text-fg">Based in</h3>
            <p className="mt-2 text-sm leading-relaxed text-fg-muted">{SITE.location}</p>
          </Card>
        </Reveal>
      </div>
    </Section>
  )
}
