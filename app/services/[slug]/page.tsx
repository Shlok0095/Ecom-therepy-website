import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import ServiceDetail from '@/components/services/ServiceDetail'
import { getServiceBySlug, services } from '@/lib/content'

type PageProps = { params: { slug: string } }

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }))
}

export function generateMetadata({ params }: PageProps): Metadata {
  const service = getServiceBySlug(params.slug)
  if (!service) return { title: 'Service' }
  return { title: service.title, description: service.short }
}

export default function ServiceDetailPage({ params }: PageProps) {
  const service = getServiceBySlug(params.slug)
  if (!service) notFound()

  const i = services.findIndex((s) => s.slug === service.slug)
  const prev = services[(i - 1 + services.length) % services.length]
  const next = services[(i + 1) % services.length]

  return <ServiceDetail service={service} prev={prev} next={next} />
}
