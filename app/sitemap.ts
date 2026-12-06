import type { MetadataRoute } from 'next'

import { services } from '@/lib/content'
import { SITE } from '@/lib/site'
import { solutionGroups } from '@/lib/solutions'

/** Every real page. (The /work/<slug> pages are "coming soon" placeholders, so they are left out.) */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['', '/services', '/solutions', '/work', '/process', '/about', '/contact']
  return [
    ...pages.map((path) => ({
      url: `${SITE.url}${path}`,
      changeFrequency: 'monthly' as const,
      priority: path === '' ? 1 : 0.8,
    })),
    ...services.map((s) => ({
      url: `${SITE.url}/services/${s.slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
    ...solutionGroups.map((g) => ({
      url: `${SITE.url}/solutions/${g.slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  ]
}
