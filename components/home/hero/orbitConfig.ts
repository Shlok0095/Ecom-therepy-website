/**
 * Shared geometry for the hero illustration. Everything in the right-hand visual is laid out on one
 * fixed 800×700 "stage" (design pixels) which `HeroVisual` scales to fit its column, so orbit
 * curves, technology cards and the laptop always stay registered to each other.
 */
export const STAGE = { w: 800, h: 700, cx: 400, cy: 362 } as const

export type OrbitNode = {
  /** Seconds for one full lap. */
  dur: number
  /** 0–1 starting offset along the path (applied as a negative `begin`). */
  phase: number
  /** Core radius in stage px. */
  r: number
  color: string
}

export type Orbit = {
  id: string
  rx: number
  ry: number
  /** Tilt of the ellipse, degrees. */
  rot: number
  /** Seconds for the slow sway of the whole orbit. */
  sway: number
  swayDeg: number
  stroke: number
  /** Resting opacity of the back / front arcs. */
  back: number
  front: number
  nodes: OrbitNode[]
  /** Hidden on small screens to simplify the composition. */
  minor?: boolean
}

export const ORBITS: Orbit[] = [
  {
    id: 'o1',
    rx: 420,
    ry: 260,
    rot: 0,
    sway: 38,
    swayDeg: 1.1,
    stroke: 1.3,
    back: 0.5,
    front: 0.66,
    nodes: [
      { dur: 34, phase: 0.08, r: 4.2, color: '#333333' },
      { dur: 34, phase: 0.58, r: 2.8, color: '#777777' },
    ],
  },
  {
    id: 'o2',
    rx: 380,
    ry: 230,
    rot: 20,
    sway: 46,
    swayDeg: 1.4,
    stroke: 1.2,
    back: 0.42,
    front: 0.6,
    nodes: [
      { dur: 27, phase: 0.36, r: 4.6, color: '#444444' },
      { dur: 27, phase: 0.86, r: 2.6, color: '#555555' },
    ],
  },
  {
    id: 'o3',
    rx: 450,
    ry: 270,
    rot: -20,
    sway: 52,
    swayDeg: 1.2,
    stroke: 1.1,
    back: 0.36,
    front: 0.52,
    nodes: [
      { dur: 41, phase: 0.2, r: 4, color: '#3d3d3d' },
      { dur: 41, phase: 0.7, r: 2.6, color: '#707070' },
    ],
  },
  {
    id: 'o4',
    rx: 268,
    ry: 108,
    rot: -36,
    sway: 34,
    swayDeg: 1.8,
    stroke: 1,
    back: 0.4,
    front: 0.56,
    minor: true,
    nodes: [{ dur: 21, phase: 0.5, r: 3.4, color: '#3a3a3a' }],
  },
]

/** Closed ellipse as two arcs, starting at the left-most point and travelling clockwise on screen. */
export function ellipsePath({ rx, ry }: Pick<Orbit, 'rx' | 'ry'>): string {
  const { cx, cy } = STAGE
  return `M${cx - rx} ${cy}a${rx} ${ry} 0 1 1 ${rx * 2} 0a${rx} ${ry} 0 1 1 ${-rx * 2} 0`
}

/** Point on a (rotated) orbit for parameter `t` in degrees; t=0 is the right-most point, increasing clockwise. */
export function orbitPoint(o: Pick<Orbit, 'rx' | 'ry' | 'rot'>, t: number): { x: number; y: number } {
  const { cx, cy } = STAGE
  const r = (t * Math.PI) / 180
  const a = (o.rot * Math.PI) / 180
  const x = o.rx * Math.cos(r)
  const y = o.ry * Math.sin(r)
  return { x: cx + x * Math.cos(a) - y * Math.sin(a), y: cy + x * Math.sin(a) + y * Math.cos(a) }
}

export type TechKey = 'python' | 'react' | 'cloud' | 'aws' | 'docker' | 'github' | 'node'

export type CardAnchor = {
  key: TechKey
  label: string
  orbit: string
  /** Parameter along the orbit, degrees. */
  t: number
  /** Card edge length in stage px. */
  size: number
  /** Float amplitude (px), rotation (deg), duration (s), delay (s). */
  fy: number
  fr: number
  dur: number
  delay: number
  /** Card is dropped below the `lg` breakpoint / below `md`. */
  tier: 'core' | 'tablet' | 'desktop'
}

/** Anchored on the orbit that passes closest to the reference composition. */
export const CARDS: CardAnchor[] = [
  { key: 'python', label: 'Python', orbit: 'o2', t: 199, size: 104, fy: -9, fr: 1.4, dur: 7.2, delay: -1.2, tier: 'core' },
  { key: 'react', label: 'React', orbit: 'o3', t: 298.5, size: 108, fy: -11, fr: -1.1, dur: 8.6, delay: -3.4, tier: 'core' },
  { key: 'cloud', label: 'Cloud infrastructure', orbit: 'o1', t: 316.5, size: 100, fy: -8, fr: 1.2, dur: 6.6, delay: -0.4, tier: 'tablet' },
  { key: 'aws', label: 'AWS', orbit: 'o2', t: 153, size: 106, fy: -10, fr: -1.5, dur: 9.4, delay: -5.1, tier: 'core' },
  { key: 'docker', label: 'Docker', orbit: 'o3', t: 46.5, size: 104, fy: -9, fr: 1.0, dur: 7.8, delay: -2.3, tier: 'tablet' },
  { key: 'github', label: 'GitHub', orbit: 'o1', t: 127.5, size: 100, fy: -10, fr: 1.3, dur: 8.1, delay: -4.4, tier: 'desktop' },
  { key: 'node', label: 'Node.js', orbit: 'o2', t: 31, size: 106, fy: -8, fr: -1.2, dur: 6.9, delay: -1.9, tier: 'core' },
]

export function cardPosition(card: CardAnchor): { x: number; y: number } {
  const orbit = ORBITS.find((o) => o.id === card.orbit)
  if (!orbit) throw new Error(`Unknown orbit "${card.orbit}"`)
  return orbitPoint(orbit, card.t)
}
