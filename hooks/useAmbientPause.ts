'use client'

import { useEffect, type RefObject } from 'react'

/**
 * Pauses decorative animation while it can't be seen: when the element has scrolled out of view or the
 * tab is hidden. Sets `data-paused` on the element (CSS animations are paused from the stylesheet) and
 * pauses any SMIL timelines in the SVGs inside it.
 */
export function useAmbientPause(ref: RefObject<HTMLElement>) {
  useEffect(() => {
    const el = ref.current
    if (!el) return

    let inView = true
    let tabVisible = !document.hidden

    const apply = () => {
      const paused = !(inView && tabVisible)
      el.dataset.paused = paused ? 'true' : 'false'
      el.querySelectorAll('svg').forEach((svg) => {
        if (paused) svg.pauseAnimations()
        else svg.unpauseAnimations()
      })
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting
        apply()
      },
      { rootMargin: '120px 0px' }
    )
    io.observe(el)

    const onVisibility = () => {
      tabVisible = !document.hidden
      apply()
    }
    document.addEventListener('visibilitychange', onVisibility)

    return () => {
      io.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [ref])
}
