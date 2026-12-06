import type { ReactNode } from 'react'

import { cn } from '@/lib/cn'

/**
 * Shared primitives for the nine laptop-screen interfaces.
 *
 * Every screen is designed on one fixed canvas (960 x 600, 16:10). The laptop scales that canvas to fit its
 * display, so type and spacing stay proportional at any viewport width and the screens never reflow.
 */
export const SCREEN_W = 960
export const SCREEN_H = 600

export function Canvas({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div className={cn('relative h-[600px] w-[960px] overflow-hidden font-sans text-[13px] leading-tight', className)}>
      {children}
    </div>
  )
}

/** macOS-style window controls. */
export function Lights({ className }: { className?: string }) {
  return (
    <span className={cn('flex gap-1.5', className)} aria-hidden>
      <i className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
      <i className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
      <i className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
    </span>
  )
}

/** Smooth path through the points (Catmull-Rom converted to cubic Beziers). */
function smooth(pts: number[][]) {
  if (pts.length < 3) return pts.map((p, i) => `${i ? 'L' : 'M'}${p[0]} ${p[1]}`).join(' ')
  let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i]
    const p1 = pts[i]
    const p2 = pts[i + 1]
    const p3 = pts[i + 2] ?? p2
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6]
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6]
    d += ` C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`
  }
  return d
}

/** A line (optionally with a soft area under it). `gid` must be unique per screen. */
export function Spark({
  data,
  w,
  h,
  color,
  gid,
  area = true,
  strokeWidth = 2,
  min: lo,
  max: hi,
  className,
}: {
  data: number[]
  w: number
  h: number
  color: string
  gid: string
  area?: boolean
  strokeWidth?: number
  /** Fixed value range, so several series can share one scale. */
  min?: number
  max?: number
  className?: string
}) {
  const min = lo ?? Math.min(...data)
  const max = hi ?? Math.max(...data)
  const pad = strokeWidth + 1
  const pts = data.map((v, i) => [(i / (data.length - 1)) * w, pad + (1 - (v - min) / (max - min || 1)) * (h - pad * 2)])
  const line = smooth(pts)
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} fill="none" className={className} aria-hidden>
      {area && (
        <>
          <defs>
            <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={color} stopOpacity="0.34" />
              <stop offset="1" stopColor={color} stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={`${line} L${w} ${h} L0 ${h} Z`} fill={`url(#${gid})`} />
        </>
      )}
      <path d={line} stroke={color} strokeWidth={strokeWidth} strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  )
}

/** Circular progress. `value` is 0-100. */
export function Ring({
  value,
  size = 44,
  stroke = 4,
  color,
  track = 'rgba(255,255,255,0.12)',
  className,
  children,
}: {
  value: number
  size?: number
  stroke?: number
  color: string
  track?: string
  className?: string
  children?: ReactNode
}) {
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  return (
    <span className={cn('relative grid place-items-center', className)} style={{ width: size, height: size }}>
      <svg width={size} height={size} className="absolute inset-0 -rotate-90" aria-hidden>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={track} strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={`${(c * value) / 100} ${c}`}
        />
      </svg>
      <span className="relative">{children}</span>
    </span>
  )
}

/** Initials in a gradient disc. */
export function Avatar({ label, from, to, size = 24, className }: { label: string; from: string; to: string; size?: number; className?: string }) {
  return (
    <span
      className={cn('grid shrink-0 place-items-center rounded-full font-semibold text-white', className)}
      style={{ width: size, height: size, fontSize: size * 0.4, background: `linear-gradient(135deg, ${from}, ${to})` }}
      aria-hidden
    >
      {label}
    </span>
  )
}
