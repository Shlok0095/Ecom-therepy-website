import type { Metadata } from 'next'

import ServicesCoverflow from '@/components/services/carousel/ServicesCoverflow'
import PricingOverview from '@/components/services/PricingOverview'
import ServicesCapabilities from '@/components/services/ServicesCapabilities'
import ServicesPaths from '@/components/services/ServicesPaths'
import CtaBand from '@/components/site/CtaBand'
import PageHero from '@/components/ui/PageHero'
import { formatINR, lowestProjectPrice } from '@/lib/pricing'

export const metadata: Metadata = {
  title: 'Software Services & Starting Prices in India',
  description: `Web, SaaS, custom software, cloud, AI, mobile, design, security and ongoing support from one engineering team. Clear packages in INR, starting from ${formatINR(lowestProjectPrice())}, GST included.`,
  alternates: { canonical: '/services' },
}

export default function ServicesPage() {
  return (
    <>
      <PageHero
        label="Services"
        title="Software services for modern businesses."
        description="Frontend to cloud, from one engineering team."
        className="pb-10 md:pb-12"
      />
      <ServicesCoverflow />
      <ServicesCapabilities />
      <ServicesPaths />
      <PricingOverview tone="base" />
      <CtaBand />
    </>
  )
}
