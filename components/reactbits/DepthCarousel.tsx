'use client'

/*
 * React Bits - Depth Carousel (free, TS + Tailwind registry variant).
 * Source: https://reactbits.dev/r/DepthCarousel-TS-TW.json
 *
 * Adapted for the Services page as a symmetric 3D coverflow. Kept from the original: the GSAP-driven fractional
 * position, the circular distance maths, transforms written straight to the DOM (no React render per frame), drag
 * with inertia, keyboard arrows and the ResizeObserver. Changed:
 *
 *  1. Layout. The original recedes to one side (cards stack behind each other and tilt right). Replaced by a
 *     coverflow: the centre card is full size, the neighbours sit either side, smaller, turned toward the centre
 *     and dimmed; everything further out fades away. Offsets are in units of the card's own width, so the same
 *     arrangement holds at any card size (the card width itself is plain CSS and changes per breakpoint).
 *  2. Items are arbitrary React nodes (`renderItem`), not images, and children only mount near the active card.
 *  3. Cards share one grid cell, so the stage is as tall as its tallest card (no fixed height).
 *  4. Removed the wheel handler: it called preventDefault and so trapped page scrolling over the carousel.
 *  5. Autoplay rewritten. Play time accrues only while allowed: on screen, tab visible, no keyboard focus inside
 *     (focus-visible only, so a mouse click on an arrow does not freeze it), no drag, and not while a mouse is
 *     actively hovering. A resting mouse stops counting as hovering after `hoverIdleMs`, so a pointer left
 *     parked over the carousel cannot leave it stuck. Any manual move restarts the timer.
 *  6. A drag no longer fires a click on release (the original selected the card under the pointer), and a flick
 *     advances exactly one card instead of projecting its velocity across several.
 *  7. The built-in arrows and dots became `controls` / `footer` render props, so the site supplies its own.
 *  8. Accessibility: slide labels, aria-hidden on inactive slides, a polite live announcement for manual moves,
 *     and reduced motion read in an effect (hydration-safe): no autoplay, instant moves.
 */

import gsap from 'gsap'
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from 'react'

import { cn } from '@/lib/cn'

const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect

const clamp = (v: number, min: number, max: number) => Math.min(Math.max(v, min), max)
/** Signed shortest distance from `from` to `index` around a ring of `n`, in (-n/2, n/2]. */
const ring = (index: number, from: number, n: number) => {
  const d = (((index - from) % n) + n) % n
  return d > n / 2 ? d - n : d
}

export interface DepthCarouselApi {
  prev: () => void
  next: () => void
  goTo: (index: number) => void
  active: number
  count: number
}

export interface DepthCarouselItemState {
  active: boolean
  /** True for the active card and its neighbours: the only ones that need their content rendered. */
  mounted: boolean
}

export interface DepthCarouselProps<T> {
  items: T[]
  renderItem: (item: T, index: number, state: DepthCarouselItemState) => ReactNode
  /** Accessible name of each slide (the "n of N" suffix is added). */
  getLabel?: (item: T, index: number) => string
  ariaLabel?: string
  /** Neighbour offset, in card widths. */
  spread?: number
  /** Degrees the neighbours turn toward the centre. */
  tilt?: number
  /** How far the neighbours sit behind the centre card, in card widths. */
  depth?: number
  /** Scale of the neighbours. */
  sideScale?: number
  /** CSS perspective, px. */
  perspective?: number
  /** How dark the neighbours get (0-1). */
  shade?: number
  /** Children mount for cards this close to the active one. */
  mountRadius?: number
  /** Duration of a move, ms. */
  duration?: number
  ease?: string
  autoplay?: boolean
  autoplayDelay?: number
  /** A resting mouse stops holding autoplay after this long. */
  hoverIdleMs?: number
  controls?: (api: DepthCarouselApi) => ReactNode
  footer?: (api: DepthCarouselApi) => ReactNode
  onChange?: (index: number) => void
  className?: string
  stageClassName?: string
  /** Width, radius and any other per-card classes. Give it a rounded-* so the dimming overlay matches. */
  cardClassName?: string
}

interface DragState {
  x: number
  startPos: number
  lastX: number
  lastT: number
  v: number
  moved: boolean
  id: number
}

export default function DepthCarousel<T>({
  items,
  renderItem,
  getLabel,
  ariaLabel = 'Carousel',
  spread = 0.76,
  tilt = 34,
  depth = 0.27,
  sideScale = 0.84,
  perspective = 1800,
  shade = 0.55,
  mountRadius = 2,
  duration = 800,
  ease = 'power3.out',
  autoplay = false,
  autoplayDelay = 4500,
  hoverIdleMs = 8000,
  controls,
  footer,
  onChange,
  className,
  stageClassName,
  cardClassName,
}: DepthCarouselProps<T>) {
  const count = items.length

  const rootRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<(HTMLDivElement | null)[]>([])
  const shadeRefs = useRef<(HTMLSpanElement | null)[]>([])

  const posRef = useRef(0)
  const focusRef = useRef(0)
  const tweenRef = useRef<gsap.core.Tween | null>(null)
  const cardWRef = useRef(480)
  const dragRef = useRef<DragState | null>(null)
  const suppressClickRef = useRef(false)

  // autoplay gates (all read by one interval, none of them re-render)
  const reducedRef = useRef(false)
  const inViewRef = useRef(true)
  const tabVisibleRef = useRef(true)
  const hoverUntilRef = useRef(0)
  const focusVisibleRef = useRef(false)
  const elapsedRef = useRef(0)

  const onChangeRef = useRef(onChange)
  onChangeRef.current = onChange
  const cfgRef = useRef({ count, spread, tilt, depth, sideScale, shade, duration, ease, hoverIdleMs, autoplayDelay })
  cfgRef.current = { count, spread, tilt, depth, sideScale, shade, duration, ease, hoverIdleMs, autoplayDelay }
  const labelRef = useRef(getLabel)
  labelRef.current = getLabel
  const itemsRef = useRef(items)
  itemsRef.current = items

  const [active, setActive] = useState(0)
  const [ready, setReady] = useState(false)
  const [announce, setAnnounce] = useState('')

  /** Write every card's transform for a (fractional) position. */
  const layout = useCallback((pos: number) => {
    const c = cfgRef.current
    const cw = cardWRef.current
    for (let i = 0; i < c.count; i++) {
      const el = cardRefs.current[i]
      if (!el) continue
      const d = ring(i, pos, c.count)
      const a = Math.abs(d)
      const s = Math.sign(d)
      const t = Math.min(a, 1) // 0 at the centre, 1 at a neighbour
      const u = clamp(a - 1, 0, 1) // 0 at a neighbour, 1 one further out

      const tx = s * (c.spread * t + c.spread * 0.4 * u) * 100 // % of the card's own width
      const tz = -(c.depth * t + 0.2 * u) * cw
      const ry = -s * (c.tilt * t + 6 * u)
      const sc = 1 - (1 - c.sideScale) * t - 0.08 * u
      const opacity = 1 - u

      el.style.transform = `translate3d(${tx.toFixed(3)}%, 0, ${tz.toFixed(2)}px) rotateY(${ry.toFixed(3)}deg) scale(${sc.toFixed(4)})`
      el.style.opacity = opacity.toFixed(3)
      el.style.zIndex = String(100 - Math.round(a * 10))
      el.style.visibility = opacity < 0.01 ? 'hidden' : 'visible'
      el.style.pointerEvents = opacity > 0.4 ? 'auto' : 'none'

      const sh = shadeRefs.current[i]
      if (sh) sh.style.opacity = (t * c.shade).toFixed(3)
    }
  }, [])

  const tweenTo = useCallback(
    (target: number, animate: boolean) => {
      tweenRef.current?.kill()
      const c = cfgRef.current
      const proxy = { p: posRef.current }
      tweenRef.current = gsap.to(proxy, {
        p: target,
        duration: animate && !reducedRef.current ? c.duration / 1000 : 0,
        ease: c.ease,
        onUpdate: () => {
          posRef.current = proxy.p
          layout(proxy.p)
        },
        onComplete: () => {
          posRef.current = ((posRef.current % c.count) + c.count) % c.count
          layout(posRef.current)
        },
      })
    },
    [layout]
  )

  const goTo = useCallback(
    (raw: number, manual: boolean) => {
      const n = cfgRef.current.count
      if (!n) return
      const idx = ((raw % n) + n) % n
      tweenTo(posRef.current + ring(idx, posRef.current, n), true)
      elapsedRef.current = 0 // any move restarts the autoplay clock
      if (idx !== focusRef.current) {
        focusRef.current = idx
        setActive(idx)
        onChangeRef.current?.(idx)
        if (manual) setAnnounce(`${labelRef.current?.(itemsRef.current[idx], idx) ?? `Slide ${idx + 1}`}, ${idx + 1} of ${n}`)
      }
    },
    [tweenTo]
  )

  const api = useMemo<DepthCarouselApi>(
    () => ({
      prev: () => goTo(focusRef.current - 1, true),
      next: () => goTo(focusRef.current + 1, true),
      goTo: (i: number) => goTo(i, true),
      active,
      count,
    }),
    [goTo, active, count]
  )

  // measure the card (its width is plain CSS and changes per breakpoint), then place everything before paint
  useIsoLayoutEffect(() => {
    const root = rootRef.current
    if (!root) return
    const measure = () => {
      const first = cardRefs.current[0]
      if (first && first.offsetWidth) cardWRef.current = first.offsetWidth
      layout(posRef.current)
    }
    measure()
    setReady(true)
    const ro = new ResizeObserver(measure)
    ro.observe(root)
    return () => ro.disconnect()
  }, [layout, count])

  useEffect(() => {
    layout(posRef.current)
  }, [layout, spread, tilt, depth, sideScale, shade])

  // reduced motion, on screen, tab visibility
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const applyMotion = () => {
      reducedRef.current = mq.matches
    }
    applyMotion()
    mq.addEventListener('change', applyMotion)

    const root = rootRef.current
    const io = root ? new IntersectionObserver(([e]) => (inViewRef.current = e.isIntersecting), { threshold: 0.2 }) : null
    if (root) io?.observe(root)
    const onVis = () => {
      tabVisibleRef.current = !document.hidden
    }
    document.addEventListener('visibilitychange', onVis)
    return () => {
      mq.removeEventListener('change', applyMotion)
      io?.disconnect()
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [])

  // autoplay: accrue play time only while every gate is open
  useEffect(() => {
    if (!autoplay || count < 2) return
    let last = performance.now()
    const id = window.setInterval(() => {
      const now = performance.now()
      const dt = now - last
      last = now
      const allowed =
        !reducedRef.current &&
        inViewRef.current &&
        tabVisibleRef.current &&
        !focusVisibleRef.current &&
        !dragRef.current?.moved &&
        now > hoverUntilRef.current
      if (!allowed) return
      elapsedRef.current += dt
      if (elapsedRef.current >= cfgRef.current.autoplayDelay) goTo(focusRef.current + 1, false)
    }, 200)
    return () => window.clearInterval(id)
  }, [autoplay, count, goTo])

  useEffect(
    () => () => {
      tweenRef.current?.kill()
    },
    []
  )

  // ----- pointer: hover tracking, drag with inertia -----
  const holdForHover = (e: ReactPointerEvent) => {
    if (e.pointerType === 'mouse') hoverUntilRef.current = performance.now() + cfgRef.current.hoverIdleMs
  }

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (cfgRef.current.count < 2 || (e.pointerType === 'mouse' && e.button !== 0)) return
    dragRef.current = {
      x: e.clientX,
      startPos: posRef.current,
      lastX: e.clientX,
      lastT: performance.now(),
      v: 0,
      moved: false,
      id: e.pointerId,
    }
  }

  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    holdForHover(e)
    const drag = dragRef.current
    if (!drag) return
    const stepPx = Math.max(cardWRef.current * 0.6, 60)
    const dx = e.clientX - drag.x
    if (!drag.moved) {
      if (Math.abs(dx) <= 6) return
      drag.moved = true
      tweenRef.current?.kill()
      rootRef.current?.setPointerCapture(drag.id)
    }
    const now = performance.now()
    drag.v = (e.clientX - drag.lastX) / Math.max(now - drag.lastT, 1)
    drag.lastX = e.clientX
    drag.lastT = now
    posRef.current = drag.startPos - dx / stepPx
    layout(posRef.current)
  }

  const endDrag = () => {
    const drag = dragRef.current
    dragRef.current = null
    if (!drag?.moved) return
    // the click that follows a drag must not select a card or follow a link
    suppressClickRef.current = true
    window.setTimeout(() => (suppressClickRef.current = false), 0)
    // Settle on the nearest card. A quick flick adds half a card in its direction, so a swipe always advances
    // one card (the original's velocity projection could carry a fast swipe two or three cards).
    const flick = Math.abs(drag.v) > 0.3 ? -Math.sign(drag.v) * 0.45 : 0
    goTo(Math.round(posRef.current + flick), true)
  }

  const onKeyDown = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault()
      goTo(focusRef.current - 1, true)
    } else if (e.key === 'ArrowRight') {
      e.preventDefault()
      goTo(focusRef.current + 1, true)
    } else if (e.key === 'Home') {
      e.preventDefault()
      goTo(0, true)
    } else if (e.key === 'End') {
      e.preventDefault()
      goTo(count - 1, true)
    }
  }

  return (
    <div
      ref={rootRef}
      className={cn(
        'relative touch-pan-y select-none outline-none focus-visible:rounded-3xl focus-visible:ring-2 focus-visible:ring-violet-soft/50 focus-visible:ring-offset-4 focus-visible:ring-offset-midnight',
        className
      )}
      role="group"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      tabIndex={0}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onPointerEnter={holdForHover}
      onPointerLeave={() => (hoverUntilRef.current = 0)}
      onKeyDown={onKeyDown}
      onFocus={(e) => {
        if ((e.target as HTMLElement).matches(':focus-visible')) focusVisibleRef.current = true
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) focusVisibleRef.current = false
      }}
      onClickCapture={(e) => {
        if (suppressClickRef.current) {
          e.preventDefault()
          e.stopPropagation()
        }
      }}
    >
      <div className="relative">
        <div
          className={cn(
            'grid justify-items-center overflow-x-clip transition-opacity duration-500',
            ready ? 'opacity-100' : 'opacity-0',
            stageClassName
          )}
          style={{ perspective: `${perspective}px` }}
        >
          {items.map((item, i) => {
            const isActive = i === active
            const mounted = Math.abs(ring(i, active, count)) <= mountRadius
            return (
              <div
                key={i}
                ref={(el) => {
                  cardRefs.current[i] = el
                }}
                className={cn(
                  'relative col-start-1 row-start-1 [will-change:transform,opacity]',
                  !isActive && 'cursor-pointer',
                  cardClassName
                )}
                role="group"
                aria-roledescription="slide"
                aria-label={`${getLabel?.(item, i) ?? `Slide ${i + 1}`}, ${i + 1} of ${count}`}
                aria-hidden={!isActive}
                onClick={() => {
                  if (i !== focusRef.current) goTo(i, true)
                }}
              >
                {renderItem(item, i, { active: isActive, mounted })}
                <span
                  ref={(el) => {
                    shadeRefs.current[i] = el
                  }}
                  aria-hidden
                  className="pointer-events-none absolute inset-0 rounded-[inherit] bg-midnight opacity-0"
                />
              </div>
            )
          })}
        </div>
        {controls?.(api)}
      </div>
      {footer?.(api)}
      <p className="sr-only" aria-live="polite">
        {announce}
      </p>
    </div>
  )
}
