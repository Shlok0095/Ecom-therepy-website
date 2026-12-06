'use client'

import DotGrid from '@/components/reactbits/DotGrid'
import { useReducedMotion } from '@/hooks/useReducedMotion'

/** Interior page hero backdrop: a springy dot grid that reacts to the cursor, faded at the edges. */
export default function GridBackdrop() {
  const reduced = useReducedMotion()
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 mask-fade-y">
        <DotGrid
          dotSize={3}
          gap={26}
          baseColor="#1d2433"
          activeColor="#9db2d0"
          proximity={140}
          paused={reduced}
          mouseInteraction={!reduced}
        />
      </div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_20%_0%,rgba(157,178,208,0.10),transparent_60%)]" />
    </div>
  )
}
