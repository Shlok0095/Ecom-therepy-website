'use client'

import { gsap } from 'gsap'
import { useEffect, useState } from 'react'

import { LOADER_SEEN_KEY } from '@/lib/loader'
import { SITE } from '@/lib/site'

/** The shortest time the loader stays up once it starts, so it reads as a deliberate beat rather than a flicker. */
const MIN_VISIBLE_MS = 500
const MIN_VISIBLE_REDUCED_MS = 250
/** The longest it ever waits for fonts and critical images. After this the site shows regardless. */
const MAX_WAIT_MS = 3000
const FADE_MS = 420

const sleep = (ms: number) => new Promise<void>((resolve) => window.setTimeout(resolve, ms))

/** Resolves when the image has loaded or failed: a broken image must never hold the site back. */
const settled = (img: HTMLImageElement) =>
  img.complete
    ? Promise.resolve()
    : new Promise<void>((resolve) => {
        img.addEventListener('load', () => resolve(), { once: true })
        img.addEventListener('error', () => resolve(), { once: true })
      })

/**
 * The branded first-load screen. It waits only for what the first screen needs: the page being interactive
 * (this effect only runs after hydration), the web fonts, and the images marked critical (`fetchpriority="high"`
 * or `data-critical`, i.e. the ones above the fold). It never waits for lazy images, below-the-fold content or
 * optional animation, gives up after MAX_WAIT_MS, and a CSS fail-safe hides it even if scripts never run.
 *
 * While it is up, GSAP's global timeline and the home hero's CSS keyframes are held, then released as it fades, so
 * the existing entrance animations (hero text, reveals) play for the visitor instead of finishing unseen behind it.
 * Nothing about those animations changes: they simply start when the loader leaves.
 */
/** Set once the loader has finished in this page load, so a re-run of the effect (React StrictMode in dev) cannot replay it. */
let finished = false

export default function SiteLoader() {
  const [phase, setPhase] = useState<'loading' | 'leaving' | 'gone'>('loading')
  const [progress, setProgress] = useState(0.08)

  useEffect(() => {
    const root = document.documentElement
    if (finished || root.getAttribute('data-loader') !== 'on') {
      setPhase('gone')
      return
    }

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let cancelled = false
    let released = false

    gsap.globalTimeline.pause()
    const release = () => {
      if (released) return
      released = true
      finished = true
      gsap.globalTimeline.resume()
      root.setAttribute('data-loader', 'done')
    }

    const run = async () => {
      const started = performance.now()
      setProgress(0.3)

      const fonts = (document.fonts ? document.fonts.ready.then(() => undefined) : Promise.resolve()).then(() => {
        if (!cancelled) setProgress((p) => Math.max(p, 0.6))
      })
      const images = Promise.all(
        Array.from(document.querySelectorAll<HTMLImageElement>('img[fetchpriority="high"], img[data-critical]')).map(settled)
      ).then(() => {
        if (!cancelled) setProgress((p) => Math.max(p, 0.85))
      })

      await Promise.race([Promise.all([fonts, images]), sleep(MAX_WAIT_MS)])
      if (cancelled) return

      const minimum = reduced ? MIN_VISIBLE_REDUCED_MS : MIN_VISIBLE_MS
      await sleep(Math.max(0, minimum - (performance.now() - started)))
      if (cancelled) return

      setProgress(1)
      await sleep(reduced ? 60 : 160)
      if (cancelled) return

      try {
        sessionStorage.setItem(LOADER_SEEN_KEY, '1')
      } catch {
        /* storage blocked: the loader simply plays again next time */
      }
      setPhase('leaving')
      await sleep(reduced ? 0 : 110)
      release()
      await sleep(reduced ? 120 : FADE_MS)
      if (!cancelled) setPhase('gone')
    }

    void run()

    return () => {
      // Only un-hold GSAP here. The loader is not "finished": in StrictMode this cleanup is followed by a second run.
      cancelled = true
      if (!released) gsap.globalTimeline.resume()
    }
  }, [])

  if (phase === 'gone') return null

  return (
    <div
      id="site-loader"
      role="status"
      aria-live="polite"
      data-state={phase}
      className="site-loader fixed inset-0 z-[200] flex flex-col items-center justify-center bg-graphite"
    >
      <span className="sr-only">Loading {SITE.name}</span>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_42%_at_50%_46%,rgba(0,0,0,0.04),transparent)]"
      />
      <div aria-hidden className="relative flex flex-col items-center">
        <span
          className="site-loader__mark block h-[72px] w-[132px] sm:h-[84px] sm:w-[154px]"
          style={{
            maskImage: `url(${SITE.mark})`,
            WebkitMaskImage: `url(${SITE.mark})`,
            maskSize: 'contain',
            WebkitMaskSize: 'contain',
            maskRepeat: 'no-repeat',
            WebkitMaskRepeat: 'no-repeat',
            maskPosition: 'center',
            WebkitMaskPosition: 'center',
          }}
        />
        <p className="mt-5 text-lg font-semibold tracking-tight text-fg">
          Ecom <span className="text-fg-muted">Therapy</span>
        </p>
        <span className="mt-7 block h-[3px] w-40 overflow-hidden rounded-full bg-line sm:w-48">
          <span
            className="site-loader__bar block h-full w-full origin-left rounded-full bg-gradient-to-r from-accent-coral to-accent-amber"
            style={{ transform: `scaleX(${progress})` }}
          />
        </span>
      </div>
    </div>
  )
}
