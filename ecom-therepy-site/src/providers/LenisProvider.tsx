import Lenis from 'lenis'
import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { gsap, registerGsap, ScrollTrigger } from '../lib/gsap'

type LenisContextValue = Lenis | null

const LenisContext = createContext<LenisContextValue>(null)

export function useLenis() {
  return useContext(LenisContext)
}

export function LenisProvider({ children }: { children: React.ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null)

  useEffect(() => {
    registerGsap()
    const prefersReduced =
      typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

    const instance = new Lenis({
      duration:        prefersReduced ? 0.01 : 0.90,  // longer easing = smoother feel
      smoothWheel:     !prefersReduced,
      wheelMultiplier: prefersReduced ? 1 : 0.85,     // reduced to prevent over-shoot on fast input
      touchMultiplier: 1.2,
      syncTouch:       true,
    })

    instance.on('scroll', ScrollTrigger.update)

    const tick = (time: number) => {
      instance.raf(time * 1000)
    }
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    setLenis(instance)
    ScrollTrigger.refresh()

    return () => {
      gsap.ticker.remove(tick)
      instance.destroy()
      setLenis(null)
    }
  }, [])

  const value = useMemo(() => lenis, [lenis])

  return <LenisContext.Provider value={value}>{children}</LenisContext.Provider>
}
