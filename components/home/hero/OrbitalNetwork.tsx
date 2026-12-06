'use client'

import { useReducedMotion } from '@/hooks/useReducedMotion'
import { cn } from '@/lib/cn'

import { ORBITS, STAGE, ellipsePath, type Orbit } from './orbitConfig'

type Layer = 'back' | 'front'

/**
 * Thin elliptical orbits around the laptop. Rendered twice: a `back` layer (full ellipses, faint,
 * underneath the laptop) and a `front` layer (only the near arcs, brighter, over the laptop) so the
 * rings genuinely wrap the device. Glowing nodes travel the paths with SMIL `animateMotion` and are
 * clipped to the matching half, so they pass behind and in front of the laptop.
 */
export default function OrbitalNetwork({ layer }: { layer: Layer }) {
  const reduced = useReducedMotion()
  const { cx, cy, w, h } = STAGE
  const front = layer === 'front'

  return (
    <svg
      aria-hidden
      viewBox={`0 0 ${w} ${h}`}
      width={w}
      height={h}
      className="pointer-events-none absolute left-0 top-0 overflow-visible will-change-transform"
    >
      <defs>
        <linearGradient id={`orbit-stroke-${layer}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#7fb6ff" />
          <stop offset="0.5" stopColor="#a99cff" />
          <stop offset="1" stopColor="#6fd0ff" />
        </linearGradient>
        <radialGradient id={`node-glow-${layer}`}>
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="0.25" stopColor="#8fd2ff" stopOpacity="0.75" />
          <stop offset="1" stopColor="#8fd2ff" stopOpacity="0" />
        </radialGradient>
        {/* In each orbit's own (rotated) frame: the far half sits behind the laptop, the near half in front. */}
        <clipPath id={`orbit-clip-${layer}`} clipPathUnits="userSpaceOnUse">
          <rect x={-300} y={front ? cy : -300} width={w + 600} height={front ? h : cy + 300} />
        </clipPath>
      </defs>

      {ORBITS.map((orbit) => (
        <OrbitRing key={orbit.id} orbit={orbit} layer={layer} reduced={reduced} cx={cx} cy={cy} />
      ))}
    </svg>
  )
}

function OrbitRing({
  orbit,
  layer,
  reduced,
  cx,
  cy,
}: {
  orbit: Orbit
  layer: Layer
  reduced: boolean
  cx: number
  cy: number
}) {
  const front = layer === 'front'
  const pathId = `${orbit.id}-${layer}`
  const d = ellipsePath(orbit)
  const clip = `url(#orbit-clip-${layer})`

  return (
    <g
      className={cn('hero-orbit-sway', orbit.minor && 'max-md:hidden')}
      style={
        {
          transformOrigin: `${cx}px ${cy}px`,
          '--sway-dur': `${orbit.sway}s`,
          '--sway-deg': `${orbit.swayDeg}deg`,
        } as React.CSSProperties
      }
    >
      <g transform={`rotate(${orbit.rot} ${cx} ${cy})`} clipPath={front ? clip : undefined}>
        <path
          id={pathId}
          d={d}
          fill="none"
          stroke={`url(#orbit-stroke-${layer})`}
          strokeWidth={orbit.stroke}
          opacity={front ? orbit.front : orbit.back}
        />
        <g clipPath={front ? undefined : clip}>
          {orbit.nodes.map((node, i) => {
            const glow = (
              <>
                <circle r={node.r * 3.4} fill={`url(#node-glow-${layer})`} />
                <circle r={node.r} fill="#fff" stroke={node.color} strokeWidth={node.r * 0.55} />
              </>
            )
            if (reduced) {
              const angle = node.phase * Math.PI * 2 + Math.PI
              return (
                <g key={i} transform={`translate(${cx + orbit.rx * Math.cos(angle)} ${cy + orbit.ry * Math.sin(angle)})`}>
                  {glow}
                </g>
              )
            }
            return (
              <g key={i}>
                {glow}
                <animateMotion
                  dur={`${node.dur}s`}
                  begin={`${-node.phase * node.dur}s`}
                  repeatCount="indefinite"
                  rotate="0"
                  calcMode="linear"
                >
                  <mpath href={`#${pathId}`} />
                </animateMotion>
              </g>
            )
          })}
        </g>
      </g>
    </g>
  )
}
