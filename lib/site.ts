/** Single source of truth for brand + navigation. */

export const SITE = {
  name: 'Ecom Therapy',
  legalName: 'Ecom Therapy Pvt. Ltd.',
  tagline: 'Software engineering for web, cloud & AI',
  description:
    'Custom web applications, cloud infrastructure, and AI integrations, delivered with structured security practices and clear engineering ownership.',
  email: 'hello@ecomtherapy.io',
  website: 'www.ecomtherapy.io',
  url: 'https://www.ecomtherapy.io',
  location: 'India · Remote-first · Serving global clients',
  responseTime: 'Within 24 hours, Monday – Saturday',
  quoteHref: '/ecom-therapy-pricing-guide.html',
  logo: '/branding/ecom-therapy-logo.png',
  /** The script "et" mark (transparent PNG): filled with a colour wherever it is used, e.g. the header and the loader. */
  mark: '/branding/ecom-therapy-mark.png',
} as const

export const NAV_LINKS = [
  { label: 'Services', href: '/services' },
  { label: 'Solutions', href: '/solutions' },
  { label: 'Work', href: '/work' },
  { label: 'Process', href: '/process' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
] as const

/** Match a pathname to the nav entry it belongs to (nested routes included). */
export function activeNavHref(pathname: string): string | undefined {
  return NAV_LINKS.find((l) => pathname === l.href || pathname.startsWith(`${l.href}/`))?.href
}

export const TECH_STACK = [
  'React',
  'Next.js',
  'TypeScript',
  'Node.js',
  'Python',
  'AWS',
  'Docker',
  'Kubernetes',
  'PostgreSQL',
  'GraphQL',
  'TensorFlow',
  'PyTorch',
  'CI/CD',
  'LLMs',
  'React Native',
  'Terraform',
] as const

/**
 * More of the stack, shown as a third row of the home page's technology marquee (the first two rows are TECH_STACK).
 * They are the platforms named under each service's Specialisms (lib/specialisms.ts).
 */
export const MORE_TECH = [
  'Shopify',
  'WordPress',
  'PHP',
  'Laravel',
  'Flutter',
  'Kotlin',
  'Swift',
  'Azure',
  'Google Cloud',
  'Figma',
] as const
