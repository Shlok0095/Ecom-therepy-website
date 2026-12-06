'use client'

import { useLayoutEffect, useRef, useState } from 'react'

import { useAmbientPause } from '@/hooks/useAmbientPause'
import { cn } from '@/lib/cn'

import FloatingLaptop from './FloatingLaptop'
import FloatingTechnologyCards from './FloatingTechnologyCards'
import MovingParticles from './MovingParticles'
import OrbitalNetwork from './OrbitalNetwork'
import { STAGE } from './orbitConfig'

/**
 * The right-hand illustration: orbits → laptop → near orbit arcs → particles → technology cards.
 *
 * Everything is laid out on a fixed 800×700 stage and uniformly scaled to the column width, so the
 * composition is identical at every size (small screens just get a smaller copy, with the
 * lower-priority cards and orbits hidden by their own breakpoint classes).
 */
export default function HeroVisual({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [ready, setReady] = useState(false)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const fit = () => el.style.setProperty('--s', String(el.clientWidth / STAGE.w))
    fit()
    setReady(true)
    const ro = new ResizeObserver(fit)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  useAmbientPause(ref)

  return (
    <div
      ref={ref}
      aria-hidden
      className={cn('hero-ambient pointer-events-none relative w-full select-none', className)}
      style={{ aspectRatio: `${STAGE.w} / ${STAGE.h}`, ['--s' as string]: 0.8 }}
    >
      <div
        className="absolute left-0 top-0 origin-top-left transition-opacity duration-700 ease-out"
        style={{ width: STAGE.w, height: STAGE.h, transform: 'scale(var(--s))', opacity: ready ? 1 : 0 }}
      >
        <OrbitalNetwork layer="back" />
        <FloatingLaptop />
        <OrbitalNetwork layer="front" />
        <MovingParticles />
        <FloatingTechnologyCards />
      </div>
    </div>
  )
}
