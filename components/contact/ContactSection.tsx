'use client'

import { ChevronDown, Clock, Globe, Mail, MapPin } from 'lucide-react'
import type { FormEvent, ReactNode } from 'react'
import { useState } from 'react'
import { FaInstagram, FaLinkedinIn, FaWhatsapp } from 'react-icons/fa'

import Card, { IconTile } from '@/components/ui/Card'
import { Button, IconButton } from '@/components/ui/Button'
import Reveal from '@/components/ui/Reveal'
import Section from '@/components/ui/Section'
import { SITE } from '@/lib/site'
import { CALENDLY_BOOKING_URL, SOCIAL_LINKS } from '@/lib/social'

type FormState = {
  name: string
  email: string
  company: string
  need: string
  budgetRange: string
  message: string
}

const NEEDS = [
  'Web Development',
  'Web Application / SaaS',
  'Custom Software',
  'DevOps & Cloud Infrastructure',
  'AI / ML Integration',
  'Mobile App',
  'UI/UX Design',
  'QA & Security Audit',
  'Maintenance & Support',
  'Not sure (discuss with us)',
]

const BUDGETS = [
  'Under ₹25,000',
  '₹25,000 – ₹75,000',
  '₹75,000 – ₹1,50,000',
  '₹1,50,000 – ₹3,00,000',
  '₹3,00,000 – ₹5,00,000',
  'Above ₹5,00,000',
  'Not sure (discuss with us)',
]

function formatBudgetForWhatsApp(f: FormState): string | null {
  if (!f.budgetRange.trim()) return null
  return `*Estimated budget:* ${f.budgetRange.trim()}`
}

function buildWhatsAppMessage(f: FormState): string {
  const budgetLine = formatBudgetForWhatsApp(f)
  const lines = [
    'Hello Ecom Therapy,',
    '',
    "I'd like to discuss a project (sent from your website contact form).",
    '',
    `*Name:* ${f.name.trim()}`,
    `*Email:* ${f.email.trim()}`,
    f.company.trim() ? `*Company / Organisation:* ${f.company.trim()}` : '',
    f.need ? `*What I need:* ${f.need}` : '',
    budgetLine || '',
    '',
    '*Project details:*',
    f.message.trim() || '(No additional details.)',
  ]
  return lines.filter(Boolean).join('\n')
}

const fieldClass =
  'w-full rounded-xl border border-line bg-midnight/70 px-4 py-3 text-[0.9375rem] text-fg placeholder:text-fg-dim transition-[border-color,box-shadow] duration-200 hover:border-line-strong focus:border-violet-soft focus:outline-none focus:ring-4 focus:ring-violet/20'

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

const details = [
  { Icon: Mail, label: 'Email', value: SITE.email, href: `mailto:${SITE.email}` },
  { Icon: Globe, label: 'Website', value: SITE.website },
  { Icon: MapPin, label: 'Location', value: SITE.location },
  { Icon: Clock, label: 'Response time', value: SITE.responseTime },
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
    company: '',
    need: '',
    budgetRange: '',
    message: '',
  })
  const set = <K extends keyof FormState>(key: K) => (value: string) => setForm((s) => ({ ...s, [key]: value }))

  const handleWhatsAppSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const text = buildWhatsAppMessage(form)
    const url = `https://wa.me/${SOCIAL_LINKS.whatsappBusinessPhone}?text=${encodeURIComponent(text)}`
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  return (
    <Section tone="base" className="py-14 md:py-20" containerClassName="grid gap-6 lg:grid-cols-12 lg:gap-8">
      {/* Form */}
      <Reveal distance={24} className="lg:col-span-7">
        <Card tone="featured" className="p-6 md:p-9">
          <h2 className="text-fluid-h2 text-fg">Tell us about your project</h2>
          <form onSubmit={handleWhatsAppSubmit} className="mt-7 grid gap-5 sm:grid-cols-2">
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
            <div className="sm:col-span-2">
              <Field label="Company / Organisation (optional)" htmlFor="company">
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
            </div>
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
              <Button type="submit" variant="primary" size="lg" className="w-full">
                Send on WhatsApp →
              </Button>
              <p className="mt-3 text-center text-xs text-fg-dim">
                Opens WhatsApp with your answers filled in.
              </p>
            </div>
          </form>
        </Card>
      </Reveal>

      {/* Direct + booking */}
      <div className="flex flex-col gap-6 lg:col-span-5">
        <Reveal distance={24} delay={0.1}>
          <Card tone="inset" className="p-6 md:p-8">
            <h2 className="text-fluid-h3 text-fg">Contact details</h2>
            <dl className="mt-5 divide-y divide-line">
              {details.map(({ Icon, label, value, href }) => (
                <div key={label} className="flex items-start gap-4 py-4 first:pt-0">
                  <IconTile className="h-10 w-10">
                    <Icon strokeWidth={1.7} aria-hidden />
                  </IconTile>
                  <div>
                    <dt className="text-xs font-medium uppercase tracking-[0.12em] text-fg-dim">{label}</dt>
                    <dd className="mt-1 text-[0.9375rem] text-fg">
                      {href ? (
                        <a href={href} className="underline-offset-4 hover:text-violet-soft hover:underline">
                          {value}
                        </a>
                      ) : (
                        value
                      )}
                    </dd>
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
          <div className="rounded-2xl border border-violet-soft/20 bg-[linear-gradient(125deg,#2b2266_0%,#1d2037_60%,#161a2a_100%)] p-6 shadow-lift md:p-8">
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
