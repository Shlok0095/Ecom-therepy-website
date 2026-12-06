'use client'

import { useEffect, useMemo, useRef, useState } from 'react'

import { useSafeReducedMotion } from '@/components/home/useSafeReducedMotion'
import { Button } from '@/components/ui/Button'
import Reveal from '@/components/ui/Reveal'
import { services } from '@/lib/content'

import { screenFor } from './screens'
import ShowcaseLaptop, { type ShowcaseSlide } from './ShowcaseLaptop'

/** Time each service stays on screen. */
const AUTO_MS = 5000
const COUNT = services.length

/**
 * Home "Services": one laptop whose display slides through the nine services on its own, one purpose-built
 * interface each, in the order of lib/content. There are no controls and nothing the pointer can stop: the
 * slideshow keeps running whatever the mouse is doing (a visitor who scrolls here with the cursor resting on the
 * laptop must still see it move). It only rests while the section is offscreen, while the tab is hidden, and under
 * reduced motion (which shows the first service, still). The one action is the link to the full /services page.
 */
export default function ServicesShowcase() {
  const reduce = useSafeReducedMotion()
  const rootRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const [inView, setInView] = useState(false)
  const [tabVisible, setTabVisible] = useState(true)

  const slides = useMemo<ShowcaseSlide[]>(() => services.map((s) => ({ id: s.slug, Screen: screenFor(s.slug) })), [])

  useEffect(() => {
    const el = rootRef.current
    if (!el) return
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.25 })
    io.observe(el)
    const onVisibility = () => setTabVisible(!document.hidden)
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      io.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  const playing = !reduce && inView && tabVisible

  // One timer per screen: it is cleared and restarted whenever the slideshow pauses, resumes or advances.
  useEffect(() => {
    if (!playing) return
    const id = window.setTimeout(() => setActive((i) => (i + 1) % COUNT), AUTO_MS)
    return () => window.clearTimeout(id)
  }, [playing, active])

  return (
    <div ref={rootRef} className="mt-12 flex flex-col items-center gap-6 sm:gap-8">
      <Reveal distance={28} className="w-full">
        <ShowcaseLaptop
          slides={slides}
          active={active}
          direction={1}
          floating={inView && !reduce}
          className="mx-auto max-w-[880px]"
        />
      </Reveal>

      <Reveal distance={14}>
        <Button href="/services" variant="secondary">
          Explore all services
        </Button>
      </Reveal>

      {/* The laptop is decorative to assistive tech; this says what it shows. */}
      <p className="sr-only">{`An animated laptop showing our services: ${services.map((s) => s.title).join(', ')}.`}</p>
    </div>
  )
}
