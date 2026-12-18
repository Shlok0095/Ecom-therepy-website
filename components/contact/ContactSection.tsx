'use client'

import { ChevronDown, Clock, Globe, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import type { FormEvent, ReactNode } from 'react'
import { useEffect, useRef, useState } from 'react'
import { FaInstagram, FaLinkedinIn, FaWhatsapp } from 'react-icons/fa'

import SiteImage from '@/components/media/SiteImage'
import Card, { IconTile } from '@/components/ui/Card'
import { Button, IconButton } from '@/components/ui/Button'
import Reveal from '@/components/ui/Reveal'
import Section from '@/components/ui/Section'
import { CONTACT, telHref, whatsappHref } from '@/lib/contact'
import { getServiceBySlug } from '@/lib/content'
import { enquiryTopics, getSolutionBySlug } from '@/lib/solutions'
import { SITE } from '@/lib/site'
import { CALENDLY_BOOKING_URL, SOCIAL_LINKS } from '@/lib/social'

type FormState = {
  name: string
  email: string
  phone: string
  company: string
  need: string
  budgetRange: string
  message: string
}

const NOT_SURE = 'Not sure (discuss with us)'

/** One option per service and per solution group (titles from the central lists), so each page can preselect its own. */
const NEEDS = [...enquiryTopics(), NOT_SURE]

const BUDGETS = [
  'Under ₹25,000',
  '₹25,000 – ₹75,000',
  '₹75,000 – ₹1,50,000',
  '₹1,50,000 – ₹3,00,000',
  '₹3,00,000 – ₹5,00,000',
  'Above ₹5,00,000',
  'Not sure (discuss with us)',
]

/** The enquiry as plain text: it becomes the body of the email to SITE.email. */
/** Longest mailto: link we hand to a mail app; longer ones are silently ignored by some of them. */
const MAILTO_LIMIT = 1900

function buildEmailBody(f: FormState): string {
  const details = [
    `Name: ${f.name.trim()}`,
    `Email: ${f.email.trim()}`,
    f.phone.trim() && `Phone: ${f.phone.trim()}`,
    f.company.trim() && `Company / Organisation: ${f.company.trim()}`,
    f.need && `What I need: ${f.need}`,
    f.budgetRange.trim() && `Estimated budget: ${f.budgetRange.trim()}`,
  ].filter(Boolean)
  return [
    'Hello Ecom Therapy,',
    '',
    "I'd like to discuss a project (sent from your website contact form).",
    '',
    ...details,
    '',
    'Project details:',
    f.message.trim() || '(No additional details.)',
  ].join('\n')
}

const fieldClass =
  'w-full rounded-xl border border-line-strong bg-white px-4 py-3 text-[0.9375rem] text-fg placeholder:text-fg-dim transition-[border-color,box-shadow] duration-200 hover:border-line-hover focus:border-black focus:outline-none focus:ring-4 focus:ring-black/10'

function Field({ label, htmlFor, children }: { label: string; htmlFor: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={htmlFor} className="text-sm font-medium text-fg">
        {label}
      </label>
      {children}
    </div>
  )
}

function Select({
  id,
  value,
  onChange,
  placeholder,
  options,
}: {
  id: string
  value: string
  onChange: (v: string) => void
  placeholder: string
  options: string[]
}) {
  return (
    <div className="relative">
      <select
        id={id}
        name={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`${fieldClass} cursor-pointer appearance-none pr-11 ${value ? '' : 'text-fg-dim'}`}
      >
        <option value="">{placeholder}</option>
        {options.map((o) => (
          <option key={o} value={o} className="bg-charcoal text-fg">
            {o}
          </option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-fg-dim" aria-hidden />
    </div>
  )
}

type DetailLine = { text: string; href?: string }

const details: { Icon: typeof Mail; label: string; lines: DetailLine[] }[] = [
  { Icon: Mail, label: 'Email', lines: [{ text: SITE.email, href: `mailto:${SITE.email}` }] },
  {
    Icon: Phone,
    label: 'Call',
    lines: CONTACT.phones.map((p) => ({ text: p.display, href: telHref(p.tel) })),
  },
  { Icon: MessageCircle, label: 'WhatsApp', lines: [{ text: CONTACT.whatsappDisplay, href: whatsappHref() }] },
  { Icon: Globe, label: 'Website', lines: [{ text: SITE.website }] },
  { Icon: MapPin, label: 'Location', lines: [{ text: SITE.location }] },
  { Icon: Clock, label: 'Response time', lines: [{ text: SITE.responseTime }] },
]

const socials = [
  { href: SOCIAL_LINKS.linkedin, label: 'LinkedIn', Icon: FaLinkedinIn },
  { href: SOCIAL_LINKS.instagram, label: 'Instagram', Icon: FaInstagram },
  { href: SOCIAL_LINKS.whatsappBusiness, label: 'WhatsApp Business', Icon: FaWhatsapp },
]

export default function ContactSection() {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    phone: '',
    company: '',
    need: '',
    budgetRange: '',
    message: '',
  })
  const formRef = useRef<HTMLFormElement>(null)
  const set = <K extends keyof FormState>(key: K) => (value: string) => setForm((s) => ({ ...s, [key]: value }))

  // A service or solution page links here with ?service=<slug>: preselect it (never overwriting a choice already made).
  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get('service')
    const topic = slug ? (getServiceBySlug(slug) ?? getSolutionBySlug(slug)) : undefined
    if (topic) setForm((f) => (f.need ? f : { ...f, need: topic.title }))
  }, [])

  // The form has no server behind it: it opens the visitor's email app with the answers filled in, addressed to
  // SITE.email. Nothing has been sent until they press send there, so the page never claims it was.
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const subject = form.need && form.need !== NOT_SURE ? `Enquiry: ${form.need}` : 'Project enquiry'
    // Mail apps (and Windows) drop a mailto: link that is too long, so a very long message is trimmed to fit.
    const build = (f: FormState) =>
      `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(buildEmailBody(f))}`
    let href = build(form)
    let message = form.message.trim()
    while (href.length > MAILTO_LIMIT && message.length > 0) {
      message = message.slice(0, Math.max(0, message.length - 120))
      href = build({ ...form, message: `${message.trimEnd()}… (shortened to fit, please add the rest when you reply)` })
    }
    window.location.href = href
  }

  return (
    <Section tone="base" className="py-14 md:py-20" containerClassName="grid gap-6 lg:grid-cols-12 lg:gap-8">
      {/* Form */}
      <Reveal distance={24} className="lg:col-span-7">
        <Card tone="featured" className="p-6 md:p-9">
          <h2 className="text-fluid-h2 text-fg">Tell us about your project</h2>
          <form ref={formRef} onSubmit={handleSubmit} className="mt-7 grid gap-5 sm:grid-cols-2">
            <Field label="Your name" htmlFor="name">
              <input
                id="name"
                type="text"
                name="name"
                autoComplete="name"
                required
                placeholder="Jane Doe"
                value={form.name}
                onChange={(e) => set('name')(e.target.value)}
                className={fieldClass}
              />
            </Field>
            <Field label="Email" htmlFor="email">
              <input
                id="email"
                type="email"
                name="email"
                autoComplete="email"
                required
                placeholder="you@company.com"
                value={form.email}
                onChange={(e) => set('email')(e.target.value)}
                className={fieldClass}
              />
            </Field>
            <Field label="Phone / WhatsApp (optional)" htmlFor="phone">
              <input
                id="phone"
                type="tel"
                name="phone"
                inputMode="tel"
                autoComplete="tel"
                placeholder="+91 98765 43210"
                value={form.phone}
                onChange={(e) => set('phone')(e.target.value)}
                className={fieldClass}
              />
            </Field>
            <Field label="Company (optional)" htmlFor="company">
              <input
                id="company"
                type="text"
                name="company"
                autoComplete="organization"
                placeholder="Company name"
                value={form.company}
                onChange={(e) => set('company')(e.target.value)}
                className={fieldClass}
              />
            </Field>
            <Field label="What do you need?" htmlFor="need">
              <Select id="need" value={form.need} onChange={set('need')} placeholder="Select a service" options={NEEDS} />
            </Field>
            <Field label="Estimated budget (optional)" htmlFor="budgetRange">
              <Select
                id="budgetRange"
                value={form.budgetRange}
                onChange={set('budgetRange')}
                placeholder="Select a range"
                options={BUDGETS}
              />
            </Field>
            <div className="sm:col-span-2">
              <Field label="Message" htmlFor="message">
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  placeholder="What are you building, and by when?"
                  value={form.message}
                  onChange={(e) => set('message')(e.target.value)}
                  className={`${fieldClass} resize-none`}
                />
              </Field>
            </div>
            <div className="sm:col-span-2">
              <Button type="submit" variant="primary" size="lg" className="w-full" data-testid="send-email">
                Send enquiry by email →
              </Button>
              <p className="mt-3 text-center text-xs leading-relaxed text-fg-muted">
                Opens your email app with your answers filled in, addressed to{' '}
                <a href={`mailto:${SITE.email}`} className="rounded-sm underline underline-offset-4 transition-colors hover:text-fg">
                  {SITE.email}
                </a>
                . Press send there to deliver it.
              </p>
            </div>
          </form>
        </Card>
      </Reveal>

      {/* Direct + booking */}
      <div className="flex flex-col gap-6 lg:col-span-5">
        <Reveal distance={24} delay={0.05}>
          <figure className="relative overflow-hidden rounded-2xl border border-line shadow-card">
            <SiteImage id="contact-support" aspect="16 / 9" sizes="(max-width: 1024px) 100vw, 480px" className="w-full" />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-midnight/90 via-midnight/55 to-transparent px-5 pb-4 pt-12 text-sm font-medium text-fg">
              We reply within 24 hours, Monday – Saturday.
            </figcaption>
          </figure>
        </Reveal>

        <Reveal distance={24} delay={0.1}>
          <Card tone="inset" className="p-6 md:p-8">
            <h2 className="text-fluid-h3 text-fg">Contact details</h2>
            <dl className="mt-5 divide-y divide-line">
              {details.map(({ Icon, label, lines }) => (
                <div key={label} className="flex items-start gap-4 py-4 first:pt-0">
                  <IconTile className="h-10 w-10">
                    <Icon strokeWidth={1.7} aria-hidden />
                  </IconTile>
                  <div>
                    <dt className="text-xs font-medium uppercase tracking-[0.12em] text-fg-muted">{label}</dt>
                    {lines.map(({ text, href }) => (
                      <dd key={text} className="mt-1 text-[0.9375rem] text-fg">
                        {href ? (
                          <a href={href} className="underline-offset-4 hover:text-violet-soft hover:underline">
                            {text}
                          </a>
                        ) : (
                          text
                        )}
                      </dd>
                    ))}
                  </div>
                </div>
              ))}
            </dl>
            <ul className="mt-3 flex gap-2.5">
              {socials.map(({ href, label, Icon }) => (
                <li key={label}>
                  <IconButton href={href} label={label}>
                    <Icon className="h-4 w-4" />
                  </IconButton>
                </li>
              ))}
            </ul>
          </Card>
        </Reveal>

        <Reveal distance={24} delay={0.2}>
          <div className="rounded-2xl border border-line bg-[linear-gradient(125deg,#fafafa_0%,#f5f5f5_100%)] p-6 shadow-card md:p-8">
            <h2 className="text-fluid-h3 text-fg">Book a call</h2>
            <p className="mt-2 text-sm leading-relaxed text-fg-muted">
              Pick a slot on Calendly for a free 30-minute call. We will review your requirements and outline next
              steps, with no commitment.
            </p>
            <Button variant="secondary" size="lg" href={CALENDLY_BOOKING_URL} className="mt-6 w-full">
              Book an appointment →
            </Button>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
