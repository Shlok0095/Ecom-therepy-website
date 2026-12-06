/**
 * The headline figures in the home page hero (years in business, projects delivered, happy clients, countries).
 *
 * These four numbers were supplied by the site owner on 2026-12-07 and are shown exactly as given. They are the
 * company's own claims, not something the code can count, so the owner must confirm each one is true for Ecom
 * Therapy before the site goes live.
 *
 *   - Change a number: edit `to` (and `suffix`). The counter animates to whatever is configured.
 *   - Add or remove a figure: add or delete an entry. The hero lays them out in one row and stacks them two by two
 *     on small screens, so four is the tidy number.
 *   - A figure nobody has confirmed yet must set `illustrative: true`. Illustrative figures are filtered out of
 *     production builds, so a placeholder can never be mistaken for a real company achievement.
 */
export interface SiteStat {
  id: string
  /** The number the counter ends on. */
  to: number
  /** Shown after the number, in the accent colour, e.g. "+". */
  suffix: string
  label: string
  /** True once the company has confirmed the figure. */
  verified: boolean
  /** Placeholder / demo figure: hidden in production. */
  illustrative?: boolean
  /** Where the figure comes from. */
  source: string
}

const OWNER_SUPPLIED = 'Supplied by the site owner on 2026-12-07. Confirm it is true for Ecom Therapy before launch.'

const ALL_STATS: SiteStat[] = [
  { id: 'years', to: 13, suffix: '+', label: 'Years in Business', verified: true, source: OWNER_SUPPLIED },
  { id: 'projects', to: 1000, suffix: '+', label: 'Projects Delivered', verified: true, source: OWNER_SUPPLIED },
  { id: 'clients', to: 500, suffix: '+', label: 'Happy Clients', verified: true, source: OWNER_SUPPLIED },
  { id: 'countries', to: 20, suffix: '+', label: 'Countries', verified: true, source: OWNER_SUPPLIED },
]

export const SITE_STATS: SiteStat[] =
  process.env.NODE_ENV === 'production' ? ALL_STATS.filter((s) => !s.illustrative) : ALL_STATS
