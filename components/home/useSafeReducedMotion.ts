'use client'

import { useReducedMotion } from 'motion/react'
import { useEffect, useState } from 'react'

/**
 * `prefers-reduced-motion`, safe to branch on in markup.
 *
 * motion's own hook reads the media query synchronously on the first client render, which differs from the
 * server render (always "no preference") and triggers a hydration mismatch for visitors who have it on. This
 * returns false until the component has mounted, so server and first client render agree, then the real value.
 */
export function useSafeReducedMotion(): boolean {
  const reduce = useReducedMotion()
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  return mounted && !!reduce
}
