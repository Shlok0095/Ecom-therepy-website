import type { CSSProperties } from 'react'

import { cn } from '@/lib/cn'

type Particle = {
  x: number
  y: number
  /** Core size, stage px. */
  s: number
  dur: number
  delay: number
  /** Drift distance, px. */
  dy: number
  dx: number
  tone: 'cyan' | 'blue' | 'violet'
}

const TONES = {
  cyan: '94,200,255',
  blue: '128,150,255',
  violet: '176,152,255',
} as const

/** Fixed, hand-placed so server and client markup agree and the composition stays balanced. */
const PARTICLES: Particle[] = [
  { x: 188, y: 262, s: 5, dur: 11, delay: -2, dy: -22, dx: 8, tone: 'cyan' },
  { x: 604, y: 214, s: 4, dur: 13, delay: -6, dy: -18, dx: -10, tone: 'blue' },
  { x: 92, y: 462, s: 6, dur: 15, delay: -9, dy: -26, dx: 12, tone: 'violet' },
  { x: 706, y: 328, s: 5, dur: 12, delay: -4, dy: -20, dx: -8, tone: 'cyan' },
  { x: 338, y: 78, s: 4, dur: 14, delay: -7, dy: 20, dx: 10, tone: 'blue' },
  { x: 556, y: 612, s: 5, dur: 10, delay: -1, dy: -24, dx: -12, tone: 'violet' },
  { x: 232, y: 604, s: 4, dur: 16, delay: -11, dy: -16, dx: 9, tone: 'cyan' },
  { x: 742, y: 520, s: 6, dur: 13, delay: -5, dy: -22, dx: -9, tone: 'blue' },
  { x: 440, y: 646, s: 3, dur: 12, delay: -3, dy: -14, dx: 6, tone: 'cyan' },
  { x: 128, y: 112, s: 3, dur: 17, delay: -8, dy: 18, dx: -6, tone: 'violet' },
  { x: 662, y: 98, s: 3, dur: 14, delay: -10, dy: 16, dx: 8, tone: 'cyan' },
  { x: 36, y: 262, s: 4, dur: 12, delay: -2, dy: -20, dx: 10, tone: 'blue' },
  { x: 770, y: 214, s: 3, dur: 15, delay: -12, dy: -18, dx: -7, tone: 'violet' },
  { x: 394, y: 22, s: 3, dur: 13, delay: -6, dy: 14, dx: -8, tone: 'blue' },
]

/** Slow, sparse drifting motes. Pure CSS transform/opacity; the glow is a gradient, not a blur filter. */
export default function MovingParticles() {
  return (
    <>
      {PARTICLES.map((p, i) => {
        const glow = p.s * 4
        const rgb = TONES[p.tone]
        return (
          <span
            key={i}
            aria-hidden
            className={cn('hero-particle pointer-events-none absolute rounded-full', i >= 7 && 'max-md:hidden')}
            style={
              {
                left: p.x - glow / 2,
                top: p.y - glow / 2,
                width: glow,
                height: glow,
                background: `radial-gradient(closest-side, rgba(255,255,255,0.95) 0%, rgba(${rgb},0.85) ${(p.s / glow) * 100}%, rgba(${rgb},0.25) 55%, rgba(${rgb},0) 100%)`,
                '--dur': `${p.dur}s`,
                '--delay': `${p.delay}s`,
                '--dx': `${p.dx}px`,
                '--dy': `${p.dy}px`,
              } as CSSProperties
            }
          />
        )
      })}
    </>
  )
}
