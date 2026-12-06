import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import SolutionDetail from '@/components/solutions/SolutionDetail'
import { PRIMARY_PHONE } from '@/lib/contact'
import { SITE } from '@/lib/site'
import { getSolutionBySlug, solutionGroups } from '@/lib/solutions'

type PageProps = { params: { slug: string } }

// Only the five known groups exist; any other slug is a real 404.
export const dynamicParams = false

export function generateStaticParams() {
  return solutionGroups.map((g) => ({ slug: g.slug }))
}

export function generateMetadata({ params }: PageProps): Metadata {
  const group = getSolutionBySlug(params.slug)
  if (!group) return { title: 'Solution' }

  const title = `${group.title} in India`
  const description = `${group.short} Quoted to your requirements, with a reply within 24 hours.`
  const url = `/solutions/${group.slug}`

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: 'website', url, title: `${title} | ${SITE.name}`, description },
  }
}

export default function SolutionPage({ params }: PageProps) {
  const group = getSolutionBySlug(params.slug)
  if (!group) notFound()

  const pageUrl = `${SITE.url}/solutions/${group.slug}`
  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: group.title,
      description: group.short,
      url: pageUrl,
      provider: { '@type': 'Organization', name: SITE.legalName, url: SITE.url, telephone: PRIMARY_PHONE.tel },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: group.title,
        itemListElement: group.items.map((item) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: item.title, description: item.text },
        })),
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url },
        { '@type': 'ListItem', position: 2, name: 'Solutions', item: `${SITE.url}/solutions` },
        { '@type': 'ListItem', position: 3, name: group.title, item: pageUrl },
      ],
    },
  ]

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <SolutionDetail group={group} />
    </>
  )
}
