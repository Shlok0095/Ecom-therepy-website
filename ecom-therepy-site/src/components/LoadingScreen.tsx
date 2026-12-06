/**
 * Loading screen — exact hashgraphvc.com style.
 *
 * • Pure #020306 black background
 * • Large hexagonal outline (their signature geometric shape)
 * • Character-scramble "glitch" reveal on the company name
 * • Thin progress line beneath
 * • Small brand tagline notice at bottom
 */

import { useEffect, useRef, useState } from 'react'
import { brand } from '../data/content'

// ─── Character scramble ───────────────────────────────────────────────────────

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789·:/\\|_-'

function GlitchText({ text, delay = 0 }: { text: string; delay?: number }) {
  const [out, setOut] = useState(() => ''.padEnd(text.length, '·'))
  const raf = useRef(0)

  useEffect(() => {
    let step = 0
    // Each character takes 6 ticks to "land", with a few extra ticks of scramble
    const totalTicks = text.length * 6 + 16

    const tick = () => {
      const next = text
        .split('')
        .map((ch, i) => {
          if (ch === ' ') return ' '
          const landAt = i * 6
          if (step > landAt + 10) return ch
          if (step > landAt) return CHARS[Math.floor(Math.random() * CHARS.length)]
          return '·'
        })
        .join('')

      setOut(next)
      step++
      if (step <= totalTicks) raf.current = requestAnimationFrame(tick)
    }

    const t = window.setTimeout(() => {
      raf.current = requestAnimationFrame(tick)
    }, delay)

    return () => {
      clearTimeout(t)
      cancelAnimationFrame(raf.current)
    }
  }, [text, delay])

  return <span aria-label={text}>{out}</span>
}

// ─── Hexagonal SVG outline ────────────────────────────────────────────────────
// Matches the large diamond/hex shape visible in hashgraphvc's loading screen.

function HexOutline() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.065]"
      viewBox="0 0 900 900"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden
    >
      {/* Outer hex */}
      <polygon
        points="450,55 845,275 845,625 450,845 55,625 55,275"
        fill="none"
        stroke="white"
        strokeWidth="1"
      />
      {/* Inner hex */}
      <polygon
        points="450,110 790,300 790,600 450,790 110,600 110,300"
        fill="none"
        stroke="white"
        strokeWidth="0.6"
      />
      {/* Subtle cross lines */}
      <line x1="450" y1="55"  x2="450" y2="845" stroke="white" strokeWidth="0.3" />
      <line x1="55"  y1="450" x2="845" y2="450" stroke="white" strokeWidth="0.3" />
    </svg>
  )
}

// ─── Loading screen ───────────────────────────────────────────────────────────

export function LoadingScreen() {
  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#020306]">
      <HexOutline />

      {/* Logo — glitch scramble */}
      <div className="relative z-10 select-none text-center">
        <p className="font-display text-[clamp(1.4rem,4vw,2.1rem)] font-bold uppercase tracking-[0.42em] text-white">
          <GlitchText text={brand.name.toUpperCase()} delay={180} />
        </p>

        {/* Tagline */}
        <p className="mt-3 text-[9px] font-bold uppercase tracking-[0.58em] text-neutral-600">
          <GlitchText text={brand.tagline.toUpperCase()} delay={600} />
        </p>

        {/* Progress line */}
        <div className="mx-auto mt-10 h-px w-44 overflow-hidden bg-white/10">
          <div className="loading-fill h-full bg-white/55" />
        </div>

        {/* "LOADING" label */}
        <p className="mt-3 text-[9px] font-bold uppercase tracking-[0.55em] text-neutral-600 loading-label">
          Loading
        </p>
      </div>

      {/* Bottom notice — mirrors hashgraphvc's "THIS EXPERIENCE INCLUDES SOUND" */}
      <p className="absolute bottom-9 left-1/2 -translate-x-1/2 text-center text-[8px] uppercase leading-[1.9] tracking-[0.25em] text-neutral-700">
        Tech &amp; AI consulting platform<br />
        Strategy · Architecture · Delivery
      </p>
    </div>
  )
}
