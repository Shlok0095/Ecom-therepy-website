import type { CSSProperties } from 'react'

/**
 * Layered waves along the foot of the hero: lavender, soft blue and periwinkle at the back, a stronger
 * blue crest, and finally the page's own graphite (#151720) so the light hero flows into the dark
 * content below with no hard edge. Each layer is one very wide SVG that slides horizontally; its period
 * divides half its width, so the -50% loop is seamless.
 */

const VB_W = 2400
const VB_H = 260

/** Smooth sine-like wave built from quadratic segments (Q then reflected T), filled down to the baseline. */
function wavePath(base: number, amp: number, period: number, phase: number): string {
  const half = period / 2
  const x0 = -phase
  let d = `M${x0} ${base}Q${x0 + period / 4} ${base - 2 * amp} ${x0 + half} ${base}`
  for (let x = x0 + period; x <= VB_W + period; x += half) d += `T${x} ${base}`
  return `${d}V${VB_H}H${x0}Z`
}

type Layer = {
  id: string
  base: number
  amp: number
  period: number
  phase: number
  from: string
  to: string
  opacity: number
  /** Seconds per loop. */
  dur: number
  reverse?: boolean
}

const LAYERS: Layer[] = [
  { id: 'lavender', base: 80, amp: 22, period: 1200, phase: 300, from: '#ebe7ff', to: '#ddd7fb', opacity: 0.95, dur: 78 },
  { id: 'sky', base: 104, amp: 26, period: 600, phase: 150, from: '#d6e4ff', to: '#c2d4fd', opacity: 0.95, dur: 56, reverse: true },
  { id: 'periwinkle', base: 132, amp: 24, period: 1200, phase: 700, from: '#a9bcf8', to: '#8ea6f4', opacity: 0.92, dur: 42 },
  { id: 'brand', base: 166, amp: 17, period: 600, phase: 40, from: '#7691ef', to: '#4f6eea', opacity: 0.9, dur: 32, reverse: true },
  { id: 'canvas', base: 204, amp: 13, period: 1200, phase: 420, from: '#151720', to: '#151720', opacity: 1, dur: 48 },
]

export default function BottomWaves() {
  return (
    <div className="absolute inset-x-0 bottom-0 h-[clamp(190px,27vh,300px)] overflow-hidden">
      {LAYERS.map((l) => (
        <svg
          key={l.id}
          className="hero-wave absolute bottom-0 left-0 h-full"
          style={
            {
              width: 'max(200%, 1800px)',
              '--dur': `${l.dur}s`,
              '--dir': l.reverse ? 'reverse' : 'normal',
              opacity: l.opacity,
            } as CSSProperties
          }
          viewBox={`0 0 ${VB_W} ${VB_H}`}
          preserveAspectRatio="none"
          aria-hidden
        >
          <defs>
            <linearGradient id={`wave-${l.id}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={l.from} />
              <stop offset="1" stopColor={l.to} />
            </linearGradient>
          </defs>
          <path d={wavePath(l.base, l.amp, l.period, l.phase)} fill={`url(#wave-${l.id})`} />
        </svg>
      ))}
    </div>
  )
}
