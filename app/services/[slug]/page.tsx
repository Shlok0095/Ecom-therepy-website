import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import ServiceDetail from '@/components/services/ServiceDetail'
import { PRIMARY_PHONE } from '@/lib/contact'
import { getServiceBySlug, services } from '@/lib/content'
import { PRICING_META, entryPackage, startingPriceLabel } from '@/lib/pricing'
import { faqsFor, fillTokens, getServiceGuide } from '@/lib/service-guide'
import { SITE } from '@/lib/site'

type PageProps = { params: { slug: string } }

// Only the nine known services exist; any other slug is a real 404 (not a 200 "not found" page, which app/loading.tsx
// would otherwise stream).
export const dynamicParams = false

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }))
}

/** A unique title and description per service; the price in them comes from the pricing data. */
export function generateMetadata({ params }: PageProps): Metadata {
  const service = getServiceBySlug(params.slug)
  if (!service) return { title: 'Service' }

  const guide = getServiceGuide(service.slug)
  const title = `${service.title} in India, from ${startingPriceLabel(service.slug)}`
  const description = guide ? fillTokens(guide.seoDescription, service.slug) : service.short
  const url = `/services/${service.slug}`

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: 'website', url, title: `${title} | ${SITE.name}`, description },
  }
}

export default function ServiceDetailPage({ params }: PageProps) {
  const service = getServiceBySlug(params.slug)
  if (!service) notFound()

  const i = services.findIndex((s) => s.slug === service.slug)
  const prev = services[(i - 1 + services.length) % services.length]
  const next = services[(i + 1) % services.length]

  const entry = entryPackage(service.slug)
  const faqs = faqsFor(service.slug)
  const pageUrl = `${SITE.url}/services/${service.slug}`

  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: service.title,
      description: service.short,
      url: pageUrl,
      provider: { '@type': 'Organization', name: SITE.legalName, url: SITE.url, telephone: PRIMARY_PHONE.tel },
      ...(entry && {
        offers: {
          '@type': 'Offer',
          priceCurrency: PRICING_META.currency,
          price: entry.price,
          priceSpecification: {
            '@type': 'UnitPriceSpecification',
            priceCurrency: PRICING_META.currency,
            minPrice: entry.price,
            valueAddedTaxIncluded: PRICING_META.pricesIncludeGst,
            ...(entry.unit === 'month' && { unitText: 'MON' }),
          },
          url: pageUrl,
        },
      }),
    },
    ...(faqs.length > 0
      ? [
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
      : []),
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url },
        { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE.url}/services` },
        { '@type': 'ListItem', position: 3, name: service.title, item: pageUrl },
      ],
    },
  ]

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <ServiceDetail service={service} prev={prev} next={next} />
    </>
  )
}
