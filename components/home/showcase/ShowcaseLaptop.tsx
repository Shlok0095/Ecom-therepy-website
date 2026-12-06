'use client'

import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useLayoutEffect, useRef, useState, type ComponentType, type CSSProperties } from 'react'

import GlareHover from '@/components/reactbits/GlareHover'
import { useSafeReducedMotion } from '@/components/home/useSafeReducedMotion'

import { SCREEN_H, SCREEN_W } from './screens/kit'

const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect

export type ShowcaseSlide = { id: string; Screen: ComponentType }

/*
 * A CSS-3D laptop (lid, deck and thin slab edges) seen from a gentle three-quarter angle. The chassis is built
 * once and stays put; only the content of the display slides. Coordinates are "stage px"; the whole stage is
 * scaled to its container with a transform, so every viewport gets the same proportions with no reflow.
 */
const STAGE_W = 800
const STAGE_H = 610
const LID_W = 720
const LID_H = 470
const TL = 8 // lid thickness
const DECK_D = 300 // deck depth
const TK = 10 // deck thickness
const HINGE_X = STAGE_W / 2
const HINGE_Y = 480
const LEAN = 8 // degrees the lid leans back past vertical
const RIM = 3 // aluminium rim -> black bezel
const PAD_X = 11 // bezel -> display
const PAD_TOP = 21
const PAD_BOTTOM = 11
/** The 960x600 design canvas is scaled to the display's width (692px). */
const SCREEN_SCALE = (LID_W - 2 * RIM - 2 * PAD_X) / SCREEN_W

const ALU = 'linear-gradient(180deg,#373737 0%,#161616 100%)'
const ALU_SIDE = 'linear-gradient(180deg,#242424 0%,#0a0a0a 100%)'

const abs: CSSProperties = { position: 'absolute' }
const preserve3d: CSSProperties = { transformStyle: 'preserve-3d' }

function Deck() {
  const W = LID_W
  const D = DECK_D
  return (
    <svg viewBox={`0 0 ${W} ${D}`} width={W} height={D} style={{ display: 'block' }} aria-hidden>
      <defs>
        <linearGradient id="sc-deck" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3d3d3d" />
          <stop offset="0.45" stopColor="#242424" />
          <stop offset="1" stopColor="#121212" />
        </linearGradient>
        <linearGradient id="sc-sheen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.1" />
          <stop offset="0.45" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="1" stopColor="#a7a7a7" stopOpacity="0.1" />
        </linearGradient>
        <radialGradient id="sc-bloom" cx="0.5" cy="0.45" r="0.65">
          <stop offset="0" stopColor="#959595" stopOpacity="0.2" />
          <stop offset="1" stopColor="#959595" stopOpacity="0" />
        </radialGradient>
        {/* one rounded-key tile repeated across each row: a handful of elements, no per-key DOM */}
        <pattern id="sc-key" x="40" y="0" width="48" height="32" patternUnits="userSpaceOnUse">
          <rect x="2" y="3" width="44" height="26" rx="5" fill="#222222" />
          <rect x="2" y="3" width="44" height="2.5" rx="1.2" fill="#373737" />
        </pattern>
        <pattern id="sc-fn" x="40" y="0" width="48" height="16" patternUnits="userSpaceOnUse">
          <rect x="2" y="1" width="44" height="13" rx="3.5" fill="#161616" />
        </pattern>
      </defs>

      <rect width={W} height={D} rx="14" fill="url(#sc-deck)" />
      <rect width={W} height={D} rx="14" fill="url(#sc-sheen)" />
      <rect width={W} height="10" rx="3" fill="#050505" opacity="0.7" />

      {/* keyboard */}
      <rect x="32" y="24" width="656" height="200" rx="11" fill="#040404" />
      <rect x="40" y="31" width="640" height="16" fill="url(#sc-fn)" />
      {[50, 82, 114, 146].map((y) => (
        <rect key={y} x="40" y={y} width="640" height="32" fill="url(#sc-key)" />
      ))}
      <rect x="40" y="178" width="144" height="32" fill="url(#sc-key)" />
      <rect x="190" y="181" width="322" height="26" rx="5" fill="#222222" />
      <rect x="190" y="181" width="322" height="2.5" rx="1.2" fill="#373737" />
      {[518, 566].map((x) => (
        <rect key={x} x={x} y="181" width="44" height="26" rx="5" fill="#222222" />
      ))}
      {[616, 646].map((x) => (
        <rect key={x} x={x} y="190" width="28" height="17" rx="4" fill="#222222" />
      ))}
      <rect x="32" y="24" width="656" height="200" rx="11" fill="url(#sc-bloom)" />

      {/* trackpad */}
      <rect x="250" y="240" width="220" height="46" rx="9" fill="#151515" stroke="#323232" strokeWidth="1" />
      <rect x="250" y="240" width="220" height="46" rx="9" fill="url(#sc-sheen)" />
      <rect x="322" y={D - 7} width="76" height="3" rx="1.5" fill="#060606" opacity="0.8" />
    </svg>
  )
}

const slideVariants = {
  enter: (dir: number) => ({ x: dir > 0 ? '100%' : '-100%', opacity: 0.55 }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({ x: dir > 0 ? '-100%' : '100%', opacity: 0.55 }),
}
const fadeVariants = {
  enter: { opacity: 0 },
  center: { opacity: 1 },
  exit: { opacity: 0 },
}

type ShowcaseLaptopProps = {
  slides: ShowcaseSlide[]
  active: number
  /** +1 slides content in from the right (forward), -1 from the left (back). */
  direction: 1 | -1
  /** Run the float animation (off when the section is offscreen). */
  floating: boolean
  className?: string
}

export default function ShowcaseLaptop({ slides, active, direction, floating, className }: ShowcaseLaptopProps) {
  const reduce = useSafeReducedMotion()
  const wrapRef = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState<number | null>(null)

  useIsoLayoutEffect(() => {
    const el = wrapRef.current
    if (!el) return
    const measure = () => setScale(el.clientWidth / STAGE_W)
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const slide = slides[active]
  const Screen = slide.Screen

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className={className}
      style={{ position: 'relative', width: '100%', aspectRatio: `${STAGE_W} / ${STAGE_H}` }}
    >
      <div
        style={{
          ...abs,
          left: 0,
          top: 0,
          width: STAGE_W,
          height: STAGE_H,
          transform: `scale(${scale ?? 0})`,
          transformOrigin: '0 0',
          opacity: scale === null ? 0 : 1,
        }}
      >
        {/* ambient light behind the device */}
        <div
          className="pointer-events-none"
          style={{
            ...abs,
            left: HINGE_X - 380,
            top: HINGE_Y - 470,
            width: 760,
            height: 560,
            background:
              'radial-gradient(closest-side, rgba(108,108,108,0.34) 0%, rgba(181,181,181,0.1) 52%, rgba(108,108,108,0) 100%)',
          }}
        />
        {/* contact shadow, in step with the float */}
        <div
          className="showcase-shadow pointer-events-none"
          data-paused={!floating}
          style={{
            ...abs,
            left: HINGE_X - 340,
            top: HINGE_Y + 70,
            width: 680,
            height: 86,
            background: 'radial-gradient(closest-side, rgba(2,2,2,0.75) 0%, rgba(2,2,2,0.3) 55%, rgba(2,2,2,0) 100%)',
          }}
        />

        <div style={{ ...abs, left: HINGE_X, top: HINGE_Y, width: 0, height: 0 }}>
          <div className="showcase-float" data-paused={!floating} style={{ ...abs, left: 0, top: 0 }}>
            <div style={{ perspective: 3200, perspectiveOrigin: '0px -200px', width: 0, height: 0 }}>
              <div style={{ ...abs, left: 0, top: 0, ...preserve3d, transform: 'rotateX(-11deg) rotateY(8deg)' }}>
                {/* LID */}
                <div
                  style={{
                    ...abs,
                    ...preserve3d,
                    left: -LID_W / 2,
                    top: -LID_H,
                    width: LID_W,
                    height: LID_H,
                    transformOrigin: '50% 100%',
                    transform: `rotateX(${LEAN}deg)`,
                  }}
                >
                  {/* back panel and slab edges */}
                  <div style={{ ...abs, inset: 0, borderRadius: 18, background: ALU, transform: `translateZ(${-TL}px)` }} />
                  <div style={{ ...abs, left: 0, top: 0, width: LID_W, height: TL, background: ALU_SIDE, transformOrigin: '50% 0', transform: 'rotateX(-90deg)' }} />
                  <div style={{ ...abs, left: 0, top: 0, width: TL, height: LID_H, background: ALU_SIDE, transformOrigin: '0 0', transform: 'rotateY(90deg)' }} />
                  <div style={{ ...abs, left: LID_W, top: 0, width: TL, height: LID_H, background: ALU_SIDE, transformOrigin: '0 0', transform: 'rotateY(90deg)' }} />

                  {/* front: aluminium rim -> black bezel -> display */}
                  <div
                    style={{
                      ...abs,
                      inset: 0,
                      borderRadius: 18,
                      background: ALU,
                      boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.08)',
                    }}
                  >
                    <div style={{ ...abs, inset: RIM, borderRadius: 15, background: '#020202' }}>
                      <span
                        style={{
                          ...abs,
                          top: 8,
                          left: '50%',
                          width: 4,
                          height: 4,
                          marginLeft: -2,
                          borderRadius: 999,
                          background: '#101010',
                          boxShadow: '0 0 0 1px #242424',
                        }}
                      />
                      <div
                        style={{
                          ...abs,
                          left: PAD_X,
                          right: PAD_X,
                          top: PAD_TOP,
                          bottom: PAD_BOTTOM,
                          overflow: 'hidden',
                          borderRadius: 5,
                          background: '#030303',
                        }}
                      >
                        <GlareHover
                          width="100%"
                          height="100%"
                          background="transparent"
                          borderRadius="5px"
                          borderColor="transparent"
                          glareColor="#ffffff"
                          glareOpacity={0.2}
                          variant="sheen"
                          rimGlint={false}
                          mode="hover"
                        >
                          <AnimatePresence initial={false} custom={direction}>
                            <motion.div
                              key={slide.id}
                              custom={direction}
                              variants={reduce ? fadeVariants : slideVariants}
                              initial="enter"
                              animate="center"
                              exit="exit"
                              transition={{ duration: reduce ? 0.25 : 0.8, ease: [0.65, 0, 0.35, 1] }}
                              style={{ ...abs, inset: 0, willChange: 'transform, opacity' }}
                            >
                              <div
                                style={{
                                  width: SCREEN_W,
                                  height: SCREEN_H,
                                  transform: `scale(${SCREEN_SCALE})`,
                                  transformOrigin: '0 0',
                                }}
                              >
                                <Screen />
                              </div>
                            </motion.div>
                          </AnimatePresence>
                        </GlareHover>
                        {/* a faint, static reflection on the glass */}
                        <div
                          className="pointer-events-none"
                          style={{
                            ...abs,
                            inset: 0,
                            background:
                              'linear-gradient(118deg, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0) 32%, rgba(255,255,255,0) 70%, rgba(170,170,170,0.05) 100%)',
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* DECK (laid flat, extending toward the viewer) */}
                <div
                  style={{
                    ...abs,
                    ...preserve3d,
                    left: -LID_W / 2,
                    top: 0,
                    width: LID_W,
                    height: DECK_D,
                    transformOrigin: '50% 0',
                    transform: 'rotateX(90deg)',
                  }}
                >
                  <Deck />
                  <div style={{ ...abs, left: 0, top: 0, width: LID_W, height: DECK_D, borderRadius: 14, background: '#060606', transform: `translateZ(${-TK}px)` }} />
                  <div
                    style={{
                      ...abs,
                      left: 0,
                      top: DECK_D,
                      width: LID_W,
                      height: TK,
                      background: 'linear-gradient(180deg,#484848 0%,#212121 100%)',
                      transformOrigin: '50% 0',
                      transform: 'rotateX(-90deg)',
                    }}
                  />
                  <div style={{ ...abs, left: 0, top: 0, width: TK, height: DECK_D, background: ALU_SIDE, transformOrigin: '0 0', transform: 'rotateY(90deg)' }} />
                  <div style={{ ...abs, left: LID_W, top: 0, width: TK, height: DECK_D, background: ALU_SIDE, transformOrigin: '0 0', transform: 'rotateY(90deg)' }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
