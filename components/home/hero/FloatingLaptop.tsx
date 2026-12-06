import type { CSSProperties } from 'react'

import CodeEditorScreen from './CodeEditorScreen'

/**
 * A real 3D laptop built from CSS planes (lid, deck and thin slab edges) so perspective, thickness and
 * the three-quarter angle are geometrically correct, with the HTML code editor mapped onto the lid.
 * Coordinates are stage px; the hinge centre sits at (HINGE_X, HINGE_Y).
 */

const W = 480 // lid / deck width
const H = 300 // lid height
const D = 290 // deck depth
const TK = 9 // deck thickness
const TL = 7 // lid thickness
const LEAN = 9 // degrees the lid leans back past vertical
const HINGE_X = 396
const HINGE_Y = 446

const ALU = 'linear-gradient(180deg,#3b405a 0%,#262a3d 100%)'
const ALU_SIDE = 'linear-gradient(180deg,#2c3047 0%,#171a29 100%)'

const abs: CSSProperties = { position: 'absolute' }
const preserve3d: CSSProperties = { transformStyle: 'preserve-3d' }

function Keyboard() {
  // One rounded-key tile per row, repeated by an SVG pattern: 1 element per row, no per-key DOM.
  const rows: { y: number; h: number; x: number; pattern: string }[] = [
    { y: 36, h: 20, x: 30, pattern: 'k0' },
    { y: 58, h: 20, x: 30, pattern: 'k0' },
    { y: 80, h: 20, x: 30, pattern: 'k1' },
    { y: 102, h: 20, x: 30, pattern: 'k2' },
  ]
  return (
    <>
      <rect x="22" y="14" width="436" height="150" rx="9" fill="#0b0d17" />
      {/* function row */}
      <rect x="30" y="20" width="420" height="12" fill="url(#k-fn)" />
      {rows.map((r) => (
        <rect key={r.y} x={r.x} y={r.y - 2} width="420" height={r.h + 2} fill={`url(#${r.pattern})`} />
      ))}
      {/* bottom row: modifiers, space bar, arrows */}
      <rect x="30" y="122" width="116" height="22" fill="url(#k0)" />
      <rect x="150" y="124" width="180" height="19" rx="3.5" fill="#2a2f47" />
      <rect x="150" y="124" width="180" height="2" rx="1" fill="#3a4062" />
      <rect x="334" y="122" width="86" height="22" fill="url(#k0)" />
      <rect x="424" y="130" width="26" height="14" rx="3" fill="#2a2f47" />
      {/* backlight bloom */}
      <rect x="22" y="14" width="436" height="150" rx="9" fill="url(#k-bloom)" />
    </>
  )
}

function DeckSurface() {
  return (
    <svg viewBox={`0 0 ${W} ${D}`} width={W} height={D} style={{ display: 'block' }} aria-hidden>
      <defs>
        <linearGradient id="deck-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#40455f" />
          <stop offset="0.45" stopColor="#2c3047" />
          <stop offset="1" stopColor="#202337" />
        </linearGradient>
        <linearGradient id="deck-sheen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.1" />
          <stop offset="0.45" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#8f9bff" stopOpacity="0.1" />
        </linearGradient>
        <radialGradient id="k-bloom" cx="0.5" cy="0.45" r="0.65">
          <stop offset="0" stopColor="#7c8cff" stopOpacity="0.2" />
          <stop offset="1" stopColor="#7c8cff" stopOpacity="0" />
        </radialGradient>
        <pattern id="k0" x="30" y="0" width="30" height="22" patternUnits="userSpaceOnUse">
          <rect x="1.5" y="2" width="27" height="19" rx="3.5" fill="#2a2f47" />
          <rect x="1.5" y="2" width="27" height="2" rx="1" fill="#3a4062" />
        </pattern>
        <pattern id="k1" x="37" y="0" width="30" height="22" patternUnits="userSpaceOnUse">
          <rect x="1.5" y="2" width="27" height="19" rx="3.5" fill="#2a2f47" />
          <rect x="1.5" y="2" width="27" height="2" rx="1" fill="#3a4062" />
        </pattern>
        <pattern id="k2" x="42" y="0" width="30" height="22" patternUnits="userSpaceOnUse">
          <rect x="1.5" y="2" width="27" height="19" rx="3.5" fill="#2a2f47" />
          <rect x="1.5" y="2" width="27" height="2" rx="1" fill="#3a4062" />
        </pattern>
        <pattern id="k-fn" x="30" y="0" width="30" height="12" patternUnits="userSpaceOnUse">
          <rect x="1.5" y="0.5" width="27" height="10" rx="2.6" fill="#252a41" />
        </pattern>
      </defs>

      <rect width={W} height={D} rx="12" fill="url(#deck-fill)" />
      <rect width={W} height={D} rx="12" fill="url(#deck-sheen)" />
      {/* hinge shadow line */}
      <rect width={W} height="9" rx="3" fill="#0d0f19" opacity="0.7" />

      <Keyboard />

      {/* trackpad */}
      <rect x="168" y="182" width="144" height="86" rx="8" fill="#242840" stroke="#363c5c" strokeWidth="1" />
      <rect x="168" y="182" width="144" height="86" rx="8" fill="url(#deck-sheen)" />
      {/* front lip notch */}
      <rect x="206" y={D - 7} width="68" height="3" rx="1.5" fill="#12141f" opacity="0.8" />
    </svg>
  )
}

export default function FloatingLaptop() {
  return (
    <>
      {/* Ambient blue-violet light behind the device, breathing slowly. */}
      <div
        aria-hidden
        className="hero-laptop-glow pointer-events-none"
        style={{
          ...abs,
          left: HINGE_X - 360,
          top: HINGE_Y - 410,
          width: 720,
          height: 560,
          background:
            'radial-gradient(closest-side, rgba(126,144,255,0.5) 0%, rgba(168,148,255,0.22) 48%, rgba(168,148,255,0) 100%)',
        }}
      />

      {/* Contact shadow: shrinks and lightens as the laptop rises, in lock-step with its float. */}
      <div
        aria-hidden
        className="hero-laptop-shadow pointer-events-none"
        style={{
          ...abs,
          left: HINGE_X - 290,
          top: HINGE_Y + 150,
          width: 580,
          height: 96,
          background:
            'radial-gradient(closest-side, rgba(52,62,150,0.5) 0%, rgba(52,62,150,0.22) 55%, rgba(52,62,150,0) 100%)',
        }}
      />

      <div style={{ ...abs, left: HINGE_X, top: HINGE_Y, width: 0, height: 0 }}>
        <div className="hero-laptop-float" style={{ ...abs, left: 0, top: 0 }}>
          <div style={{ perspective: 1800, perspectiveOrigin: '0px -140px', width: 0, height: 0 }}>
            <div className="hero-laptop-scene" style={{ ...abs, left: 0, top: 0, ...preserve3d }}>
              {/* LID */}
              <div
                style={{
                  ...abs,
                  ...preserve3d,
                  left: -W / 2,
                  top: -H,
                  width: W,
                  height: H,
                  transformOrigin: '50% 100%',
                  transform: `rotateX(${LEAN}deg)`,
                }}
              >
                {/* back panel + slab edges */}
                <div
                  style={{
                    ...abs,
                    inset: 0,
                    borderRadius: 16,
                    background: ALU,
                    transform: `translateZ(${-TL}px)`,
                  }}
                />
                <div style={{ ...abs, left: 0, top: 0, width: W, height: TL, background: ALU_SIDE, transformOrigin: '50% 0', transform: 'rotateX(-90deg)' }} />
                <div style={{ ...abs, left: 0, top: 0, width: TL, height: H, background: ALU_SIDE, transformOrigin: '0 0', transform: 'rotateY(90deg)' }} />
                <div style={{ ...abs, left: W, top: 0, width: TL, height: H, background: ALU_SIDE, transformOrigin: '0 0', transform: 'rotateY(90deg)' }} />

                {/* front: aluminium rim → black bezel → screen */}
                <div
                  style={{
                    ...abs,
                    inset: 0,
                    borderRadius: 16,
                    background: ALU,
                    boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.08)',
                  }}
                >
                  <div style={{ ...abs, inset: 2.5, borderRadius: 13.5, background: '#06070e' }}>
                    <span
                      style={{
                        ...abs,
                        top: 3.5,
                        left: '50%',
                        width: 3,
                        height: 3,
                        marginLeft: -1.5,
                        borderRadius: 999,
                        background: '#1b2036',
                        boxShadow: '0 0 0 1px #2a3050',
                      }}
                    />
                    <div style={{ ...abs, left: 7, right: 7, top: 11, bottom: 9, overflow: 'hidden', borderRadius: 4, background: '#1a1b2e' }}>
                      <CodeEditorScreen />
                      <div
                        className="hero-screen-glare pointer-events-none"
                        style={{
                          ...abs,
                          top: 0,
                          bottom: 0,
                          left: '-14%',
                          right: '-14%',
                          background:
                            'linear-gradient(118deg, rgba(255,255,255,0.17) 0%, rgba(255,255,255,0) 30%, rgba(255,255,255,0) 68%, rgba(140,160,255,0.1) 100%)',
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
                  left: -W / 2,
                  top: 0,
                  width: W,
                  height: D,
                  transformOrigin: '50% 0',
                  transform: 'rotateX(90deg)',
                }}
              >
                <DeckSurface />
                {/* slab: bottom, front, left, right */}
                <div style={{ ...abs, left: 0, top: 0, width: W, height: D, borderRadius: 12, background: '#12141f', transform: `translateZ(${-TK}px)` }} />
                <div
                  style={{
                    ...abs,
                    left: 0,
                    top: D,
                    width: W,
                    height: TK,
                    background: 'linear-gradient(180deg,#4a4f6b 0%,#2a2e45 100%)',
                    transformOrigin: '50% 0',
                    transform: 'rotateX(-90deg)',
                  }}
                />
                <div style={{ ...abs, left: 0, top: 0, width: TK, height: D, background: ALU_SIDE, transformOrigin: '0 0', transform: 'rotateY(90deg)' }} />
                <div style={{ ...abs, left: W, top: 0, width: TK, height: D, background: ALU_SIDE, transformOrigin: '0 0', transform: 'rotateY(90deg)' }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
