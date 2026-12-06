import { SERVICE_PRICING, PRICING_META } from '@/lib/pricing-data'

/**
 * Pricing model and helpers. The NUMBERS live in lib/pricing-data.ts (edit prices there, and only there); every
 * page reads them through this file, so a price changed in the data changes the services page, the service pages,
 * the homepage snapshot, the page metadata and the structured data together.
 *
 * All amounts are Indian rupees, GST included (see PRICING_META).
 */

export type PriceUnit = 'project' | 'month'

export interface PricePackage {
  id: string
  name: string
  /** Who this package suits, in one line. */
  suits: string
  /** The package's starting price in INR (GST included). A starting point for that scope, not a fixed quote. */
  price: number
  unit: PriceUnit
  /** Indicative delivery time, e.g. "2–3 weeks". */
  timeline: string
  includes: string[]
  /** Larger scopes where the final quote comes from a written scope rather than a list price. */
  scopeBased?: boolean
  /** Visual emphasis only (the middle package). */
  featured?: boolean
}

export interface AddOn {
  name: string
  /** Starting price in INR (GST included). */
  from: number
  /** What the price is for, e.g. "per page", "one-time", "per month". */
  per: string
}

/**
 * Ongoing care offered after delivery. It points at one of the Maintenance & Support plans by id, so the plan's name
 * and price are read from that service's data and are never typed a second time.
 */
export interface SupportOption {
  /** `id` of a package in the maintenance service. */
  planId: string
  note: string
}

export interface ServicePricing {
  unit: PriceUnit
  packages: PricePackage[]
  /** What is not covered by the packages (usually costs billed by third parties, or separate work). */
  excludes: string[]
  addOns: AddOn[]
  /** Ongoing care after delivery. Empty for the maintenance service itself, whose packages are the plans. */
  support: SupportOption[]
}

export interface PricingMeta {
  currency: 'INR'
  /** GST rate as a fraction (0.18 = 18%). */
  gstRate: number
  /** Whether the listed prices already include GST. */
  pricesIncludeGst: boolean
  /** When the prices were last reviewed against the market. */
  reviewedOn: string
  /** Shown wherever prices appear. */
  disclaimer: string
}

export { PRICING_META }

export const getPricing = (slug: string): ServicePricing | undefined => SERVICE_PRICING[slug]

/** Rupee formatting with Indian digit grouping: 149999 → "₹1,49,999". */
export const formatINR = (amount: number): string => `₹${Math.round(amount).toLocaleString('en-IN')}`

const unitSuffix = (unit: PriceUnit) => (unit === 'month' ? ' per month' : '')

export const entryPackage = (slug: string): PricePackage | undefined => getPricing(slug)?.packages[0]

/** The service's starting price in INR (its entry package), or undefined for an unknown slug. */
export const startingPrice = (slug: string): number | undefined => entryPackage(slug)?.price

/** "₹24,999" or "₹4,999 per month". */
export function startingPriceLabel(slug: string): string {
  const pkg = entryPackage(slug)
  return pkg ? `${formatINR(pkg.price)}${unitSuffix(pkg.unit)}` : ''
}

/** A package price with its unit, e.g. "₹74,999" or "₹4,999 per month". */
export const packagePriceLabel = (pkg: PricePackage): string => `${formatINR(pkg.price)}${unitSuffix(pkg.unit)}`

/** The lowest starting price among the one-off (per-project) services, e.g. for the page description. */
export function lowestProjectPrice(): number {
  const prices = Object.values(SERVICE_PRICING)
    .filter((p) => p.unit === 'project')
    .map((p) => p.packages[0].price)
  return prices.length ? Math.min(...prices) : 0
}

/**
 * A listed price split into the amount before GST, the GST, and the total, whichever way the prices are quoted
 * (PRICING_META.pricesIncludeGst). Whole rupees; base + gst always equals the total.
 */
export function gstBreakdown(listed: number): { base: number; gst: number; total: number } {
  if (PRICING_META.pricesIncludeGst) {
    const base = Math.round(listed / (1 + PRICING_META.gstRate))
    return { base, gst: listed - base, total: listed }
  }
  const gst = Math.round(listed * PRICING_META.gstRate)
  return { base: listed, gst, total: listed + gst }
}

/** The plan a support option points at, with its name and price, or undefined if the id is unknown. */
export function resolveSupport(option: SupportOption): { plan: PricePackage; note: string } | undefined {
  const plan = getPricing('maintenance')?.packages.find((p) => p.id === option.planId)
  return plan ? { plan, note: option.note } : undefined
}

export const gstPercent = (): string => `${Math.round(PRICING_META.gstRate * 100)}%`

/** "Incl. 18% GST" / "Excl. 18% GST", matching how the prices in the data file are quoted. */
export const gstLabel = (): string => `${PRICING_META.pricesIncludeGst ? 'Incl.' : 'Excl.'} ${gstPercent()} GST`
