import { services } from '@/lib/content'
import { PRICING_META, entryPackage, formatINR, startingPrice } from '@/lib/pricing'
import { SITE } from '@/lib/site'

export interface FaqItem {
  q: string
  a: string
}

/** The one-off services (not the monthly plan), cheapest first. */
function projectServicesByPrice() {
  return services
    .filter((s) => entryPackage(s.slug)?.unit === 'project')
    .map((s) => ({ service: s, price: startingPrice(s.slug) ?? 0 }))
    .sort((a, b) => a.price - b.price)
}

/**
 * Questions about the company as a whole (the homepage). Every figure is read from the pricing data, so these
 * answers stay correct when prices change.
 */
export function globalFaqs(): FaqItem[] {
  const ranked = projectServicesByPrice()
  const lowest = ranked[0]
  const highest = ranked[ranked.length - 1]
  const web = entryPackage('web-development')
  const mobile = entryPackage('mobile-apps')
  const care = entryPackage('maintenance')

  return [
    {
      q: 'What do your services cost?',
      a: `Starting prices run from ${formatINR(lowest.price)} (${lowest.service.title}) to ${formatINR(highest.price)} (${highest.service.title}), and every service has larger packages for bigger scopes. Prices are in Indian rupees and include GST. They are starting points for an entry-level scope; your final quotation depends on your requirements.`,
    },
    {
      q: 'How long will my project take?',
      a: `It depends on the scope. As a guide, an entry-level business website typically takes ${web?.timeline ?? 'a few weeks'} and a mobile app ${mobile?.timeline ?? 'a few months'}. Work runs in two-week sprints, each closed with a demo, so you see progress throughout.`,
    },
    {
      q: 'Who owns the code and the data?',
      a: 'You do. The code, infrastructure and data are yours, documented and maintainable, and we never lock you into proprietary platforms.',
    },
    {
      q: 'Do you offer support after launch?',
      a: care
        ? `Yes. Monthly maintenance plans start from ${formatINR(care.price)} per month and cover monitoring, security updates, backups, fixes and regular review calls. They run month to month, so you can change or stop them.`
        : 'Yes. Monthly maintenance plans cover monitoring, security updates, backups and fixes.',
    },
    {
      q: 'Is GST included in the prices?',
      a: `${PRICING_META.pricesIncludeGst ? 'Prices on this site include GST.' : 'Prices on this site are before GST.'} Hosting, domain names, paid APIs and cloud charges are billed separately at cost, because the providers charge them.`,
    },
    {
      q: 'How do I get started?',
      a: `Message us on WhatsApp, call, or send the enquiry form. We reply ${SITE.responseTime.toLowerCase()} with a clear next step, and there is no commitment in the first conversation.`,
    },
  ]
}
