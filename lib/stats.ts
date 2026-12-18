/**
 * The headline figures in the home page hero (years in business, projects delivered, happy clients, countries).
 *
 * The site owner supplied these on 2026-12-18 and they are shown exactly as given: the company has worked since
 * 2022, with 200+ projects delivered, 50+ happy clients and 5+ countries. They are the company's own claims, not
 * something the code can count, so each entry's `source` says who gave it.
 *
 *   - Years in business is not typed in: it is the current year minus FOUNDED_YEAR, so it moves up by itself each
 *     January (2026 shows 4+, 2027 will show 5+). Change FOUNDED_YEAR if the start year is different.
 *   - Change any other number: edit `to` (and `suffix`). The counter animates to whatever is configured.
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

/** The year the company started working. */
export const FOUNDED_YEAR = 2022

const OWNER_SUPPLIED = 'Supplied by the site owner on 2026-12-18.'

const ALL_STATS: SiteStat[] = [
  {
    id: 'years',
    to: Math.max(1, new Date().getFullYear() - FOUNDED_YEAR),
    suffix: '+',
    label: 'Years in Business',
    verified: true,
    source: `${OWNER_SUPPLIED} Working since ${FOUNDED_YEAR}; the number is this year minus ${FOUNDED_YEAR}.`,
  },
  { id: 'projects', to: 200, suffix: '+', label: 'Projects Delivered', verified: true, source: OWNER_SUPPLIED },
  { id: 'clients', to: 50, suffix: '+', label: 'Happy Clients', verified: true, source: OWNER_SUPPLIED },
  { id: 'countries', to: 5, suffix: '+', label: 'Countries', verified: true, source: OWNER_SUPPLIED },
]

export const SITE_STATS: SiteStat[] =
  process.env.NODE_ENV === 'production' ? ALL_STATS.filter((s) => !s.illustrative) : ALL_STATS
