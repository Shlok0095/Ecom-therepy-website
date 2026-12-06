/**
 * Tech backdrop themes — Unsplash (https://unsplash.com/license).
 *
 * HOW TO PREVIEW ON SITE
 * ─────────────────────
 * 1. Change `ACTIVE_TECH_THEME_ID` below to any key in `TECH_THEMES`.
 * 2. Save → dev server hot-reloads (or refresh). WebGL + motion live in
 *    `src/components/three/StoryScrollField.tsx`.
 *
 * Optional: tune `motionIntensity` per theme (grid / scan / dots strength).
 */

export type TechThemeId =
  | 'earth-night'
  | 'microchip'
  | 'data-center'
  | 'network-mesh'
  | 'terminal-code'
  | 'cyber-security'

export type TechThemeDef = {
  id: TechThemeId
  /** Short label for docs / UI */
  label: string
  /** One-line “when to use this” */
  mood: string
  imageUrl: string
  credit: string
  /** Multiplier for HUD-style motion in StoryScrollField shader (≈0.5–1.4) */
  motionIntensity: number
}

/**
 * ← SWITCH THEME HERE to change the background image.
 *
 *   'earth-night'     – NASA Earth from orbit, deep blue       (default dark)
 *   'data-center'     – Dark server hall with blue LED light    ← most hashgraphvc-like
 *   'microchip'       – Circuit board close-up, green/gold
 *   'network-mesh'    – Abstract node network, very dark
 *   'terminal-code'   – Code/IDE amber glow
 *   'cyber-security'  – Lock motif, cool blue
 */
export const ACTIVE_TECH_THEME_ID: TechThemeId = 'data-center'

export const TECH_THEMES: Record<TechThemeId, TechThemeDef> = {
  'earth-night': {
    id: 'earth-night',
    label: 'Earth at night (NASA)',
    mood: 'Global platforms, infra, “world-scale” engineering',
    imageUrl:
      'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=2560&q=85',
    credit: 'NASA — Unsplash',
    motionIntensity: 1,
  },
  microchip: {
    id: 'microchip',
    label: 'Microchip / hardware',
    mood: 'Semiconductors, embedded, low-level systems',
    imageUrl:
      'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=2560&q=85',
    credit: 'Unsplash',
    motionIntensity: 1.1,
  },
  'data-center': {
    id: 'data-center',
    label: 'Server / data hall',
    mood: 'Cloud, DevOps, reliability, SRE',
    imageUrl:
      'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=2560&q=85',
    credit: 'Unsplash',
    motionIntensity: 1.05,
  },
  'network-mesh': {
    id: 'network-mesh',
    label: 'Abstract network',
    mood: 'Networking, distributed systems, Web3-adjacent (still corporate)',
    imageUrl:
      'https://images.unsplash.com/photo-1639322537504-6427a16b0a28?auto=format&fit=crop&w=2560&q=85',
    credit: 'Unsplash',
    motionIntensity: 1.15,
  },
  'terminal-code': {
    id: 'terminal-code',
    label: 'Code / IDE vibe',
    mood: 'Software product, engineering culture, delivery',
    imageUrl:
      'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=2560&q=85',
    credit: 'Unsplash',
    motionIntensity: 0.95,
  },
  'cyber-security': {
    id: 'cyber-security',
    label: 'Cyber / lock motif',
    mood: 'Security, compliance, zero trust',
    imageUrl:
      'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=2560&q=85',
    credit: 'Unsplash',
    motionIntensity: 1.08,
  },
}

export function getActiveTechTheme(): TechThemeDef {
  return TECH_THEMES[ACTIVE_TECH_THEME_ID]
}

export const TECH_BACKDROP_IMAGE = getActiveTechTheme().imageUrl
export const TECH_BACKDROP_CREDIT = getActiveTechTheme().credit
export const TECH_THEME_MOTION = getActiveTechTheme().motionIntensity

/** Human-readable list (for docs or a future settings UI) */
export const TECH_THEME_OPTIONS = (Object.keys(TECH_THEMES) as TechThemeId[]).map((id) => {
  const t = TECH_THEMES[id]
  return { id: t.id, label: t.label, mood: t.mood }
})
