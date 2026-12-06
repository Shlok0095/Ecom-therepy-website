import type { Metadata } from 'next'

import { Mission, Principles, Workspace } from '@/components/about/AboutSections'
import CtaBand from '@/components/site/CtaBand'
import PageHero from '@/components/ui/PageHero'

export const metadata: Metadata = {
  title: 'About',
  alternates: { canonical: '/about' },
  description:
    'A software and IT solutions studio focused on building reliable, secure and scalable digital products for businesses ready to grow through technology.',
}

export default function AboutPage() {
  return (
    <>
      <PageHero
        label="About"
        title="We are Ecom Therapy."
        description="A software studio building reliable, secure and scalable digital products."
      />
      <Mission />
      <Principles />
      <Workspace />
      <CtaBand
        label="Work with us"
        title="Ready to build with us?"
        description="Tell us about your project. We reply within 24 hours."
        primaryLabel="Get in touch"
      />
    </>
  )
}
