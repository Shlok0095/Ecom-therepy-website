import type { Metadata } from 'next'

import ContactSection from '@/components/contact/ContactSection'
import PageHero from '@/components/ui/PageHero'

export const metadata: Metadata = {
  title: 'Contact',
  alternates: { canonical: '/contact' },
  description:
    'Tell us about your project. We respond with a technical approach, timeline, and estimate within 24 hours.',
}

export default function ContactPage() {
  return (
    <>
      <PageHero
        label="Contact"
        title="Let's build something great."
        description="Share what you are building and we will take it from there."
      />
      <ContactSection />
    </>
  )
}
