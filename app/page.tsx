import type { Metadata } from 'next'

import Capabilities from '@/components/home/Capabilities'
import ContactBlock from '@/components/home/ContactBlock'
import Hero from '@/components/home/Hero'
import HomeFaq from '@/components/home/HomeFaq'
import Industries from '@/components/home/Industries'
import Offerings from '@/components/home/Offerings'
import Rhythm from '@/components/home/Rhythm'
import Technologies from '@/components/home/Technologies'
import WhyUs from '@/components/home/WhyUs'
import PricingOverview from '@/components/services/PricingOverview'
import { PRIMARY_PHONE } from '@/lib/contact'
import { globalFaqs } from '@/lib/faq'
import { SITE } from '@/lib/site'
import { SOCIAL_LINKS } from '@/lib/social'

export const metadata: Metadata = {
  alternates: { canonical: '/' },
}

export default function HomePage() {
  const faqs = globalFaqs()

  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: SITE.legalName,
      url: SITE.url,
      logo: `${SITE.url}${SITE.logo}`,
      email: SITE.email,
      telephone: PRIMARY_PHONE.tel,
      sameAs: [SOCIAL_LINKS.linkedin, SOCIAL_LINKS.instagram],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ]

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <Hero />
      <Capabilities />
      <Offerings />
      <WhyUs />
      <Technologies />
      <Industries />
      <PricingOverview tone="base" />
      <Rhythm />
      <HomeFaq items={faqs} />
      <ContactBlock />
    </>
  )
}
