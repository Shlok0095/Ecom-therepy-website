'use client'

import { useRef } from 'react'

import { useAmbientPause } from '@/hooks/useAmbientPause'

import BackgroundArchitecture from './BackgroundArchitecture'
import BottomWaves from './BottomWaves'
import GradientWaveBackground from './GradientWaveBackground'

/**
 * Full-bleed backdrop for the home hero. Purely decorative: `pointer-events-none`, hidden from
 * assistive tech, paused while off-screen / tab hidden, and still under `prefers-reduced-motion`.
 */
export default function TechnologyHeroBackground() {
  const ref = useRef<HTMLDivElement>(null)
  useAmbientPause(ref)

  return (
    <div ref={ref} aria-hidden className="hero-ambient pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <GradientWaveBackground />
      <BackgroundArchitecture />
      <BottomWaves />
    </div>
  )
}
