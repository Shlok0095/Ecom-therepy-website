import type { Metadata } from 'next'

import ServicesCoverflow from '@/components/services/carousel/ServicesCoverflow'
import ServicesCapabilities from '@/components/services/ServicesCapabilities'
import ServicesPaths from '@/components/services/ServicesPaths'
import CtaBand from '@/components/site/CtaBand'
import PageHero from '@/components/ui/PageHero'

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Web, SaaS, custom software, cloud, AI, mobile, design, security and ongoing support from one engineering team.',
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
      <CtaBand />
    </>
  )
}
