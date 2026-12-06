'use client'

import { useEffect, useLayoutEffect, useRef, useState } from 'react'

import { screenFor } from '@/components/home/showcase/screens'
import { SCREEN_H, SCREEN_W } from '@/components/home/showcase/screens/kit'
import { cn } from '@/lib/cn'

const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect

/**
 * One service's software interface (the same nine React-built screens the home laptop shows; imported, not
 * modified), fitted to whatever width it is given. The screens are designed on a fixed 960x600 canvas; this scales
 * that canvas with a transform, inside a box with the same aspect ratio, so the preview never shifts the layout
 * and nothing loads over the network.
 */
export default function ScreenPreview({ slug, className }: { slug: string; className?: string }) {
  const boxRef = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState<number | null>(null)
  const Screen = screenFor(slug)

  useIsoLayoutEffect(() => {
    const el = boxRef.current
    if (!el) return
    const measure = () => setScale(el.clientWidth / SCREEN_W)
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  return (
    <div
      ref={boxRef}
      aria-hidden
      className={cn('pointer-events-none relative w-full select-none overflow-hidden bg-midnight', className)}
      style={{ aspectRatio: `${SCREEN_W} / ${SCREEN_H}` }}
    >
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          width: SCREEN_W,
          height: SCREEN_H,
          transform: `scale(${scale ?? 0})`,
          transformOrigin: '0 0',
          opacity: scale === null ? 0 : 1,
        }}
      >
        <Screen />
      </div>
    </div>
  )
}
