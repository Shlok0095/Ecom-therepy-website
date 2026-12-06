import { createContext, useContext, useEffect, useState } from 'react'
import { STORY_SECTIONS } from '../data/story-sections'

const StorySectionIndexContext = createContext(0)

export function StorySectionIndexProvider({ children }: { children: React.ReactNode }) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    let obs: IntersectionObserver | null = null
    let cancelled = false

    const attach = () => {
      const els = STORY_SECTIONS.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[]
      if (!els.length || cancelled) return false
      obs?.disconnect()
      obs = new IntersectionObserver(
        (entries) => {
          const hit = entries
            .filter((e) => e.isIntersecting)
            .sort((a, b) => (b.intersectionRatio ?? 0) - (a.intersectionRatio ?? 0))[0]
          const id = hit?.target?.id
          if (!id) return
          const i = STORY_SECTIONS.findIndex((s) => s.id === id)
          if (i >= 0) setIndex(i)
        },
        { rootMargin: '-42% 0px -42% 0px', threshold: [0.06, 0.12, 0.2, 0.35, 0.5] }
      )
      els.forEach((el) => obs!.observe(el))
      return true
    }

    const t0 = window.requestAnimationFrame(() => {
      if (attach()) return
      window.setTimeout(() => {
        if (!cancelled) attach()
      }, 160)
    })

    return () => {
      cancelled = true
      window.cancelAnimationFrame(t0)
      obs?.disconnect()
    }
  }, [])

  return <StorySectionIndexContext.Provider value={index}>{children}</StorySectionIndexContext.Provider>
}

export function useStorySectionIndex() {
  return useContext(StorySectionIndexContext)
}
