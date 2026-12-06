import type { CSSProperties } from 'react'

/**
 * The light, airy backdrop: stacked white → ice-blue → lavender gradients, large translucent discs
 * in the upper-left, three overlapping curved surfaces that sweep toward the bottom, soft radial
 * light behind the illustration, and two small dotted corners.
 *
 * Every moving layer is a separate element animated with transform only, so the big gradients are
 * rasterised once and merely composited as they drift.
 */
const DOTS: CSSProperties = {
  backgroundImage: 'radial-gradient(circle, #8ea3f2 1.7px, transparent 2.3px)',
  backgroundSize: '14px 14px',
}

/** Fade a block from transparent (start) to opaque (end) along a gradient direction. */
const fade = (dir: string): CSSProperties => {
  const mask = `linear-gradient(${dir}, transparent 0%, #000 100%)`
  return { maskImage: mask, WebkitMaskImage: mask }
}

export default function GradientWaveBackground() {
  return (
    <>
      {/* Base wash */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(135deg, #ffffff 0%, #f4f8ff 30%, #eaf1ff 58%, #efeaff 82%, #f3eeff 100%)',
        }}
      />

      {/* Radial light pooling behind the illustration + a lavender bloom top-right */}
      <div
        className="absolute inset-0"
        style={{
          background: [
            'radial-gradient(ellipse 46% 56% at 72% 46%, rgba(255,255,255,0.95) 0%, rgba(214,226,255,0.55) 45%, rgba(214,226,255,0) 75%)',
            'radial-gradient(ellipse 30% 36% at 96% 12%, rgba(206,190,255,0.5) 0%, rgba(206,190,255,0) 100%)',
            'radial-gradient(ellipse 40% 40% at 8% 96%, rgba(170,196,255,0.4) 0%, rgba(170,196,255,0) 100%)',
          ].join(','),
        }}
      />

      {/* Large translucent discs, upper-left */}
      <svg
        className="hero-drift-1 absolute inset-0 h-full w-full"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMinYMin slice"
        aria-hidden
      >
        <defs>
          <radialGradient id="disc-a" cx="0.35" cy="0.3" r="0.8">
            <stop offset="0" stopColor="#ffffff" stopOpacity="0.85" />
            <stop offset="0.55" stopColor="#d6e1ff" stopOpacity="0.5" />
            <stop offset="1" stopColor="#bcc6fb" stopOpacity="0.45" />
          </radialGradient>
          <radialGradient id="disc-b" cx="0.4" cy="0.35" r="0.85">
            <stop offset="0" stopColor="#ffffff" stopOpacity="0.9" />
            <stop offset="1" stopColor="#dccffb" stopOpacity="0.45" />
          </radialGradient>
          <linearGradient id="disc-c" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#c3d3ff" stopOpacity="0.5" />
            <stop offset="1" stopColor="#e6defb" stopOpacity="0.15" />
          </linearGradient>
        </defs>
        <circle cx="120" cy="40" r="500" fill="url(#disc-a)" />
        <circle cx="120" cy="40" r="500" fill="none" stroke="#fff" strokeOpacity="0.7" strokeWidth="1.5" />
        <circle cx="360" cy="230" r="300" fill="url(#disc-b)" />
        <circle cx="360" cy="230" r="300" fill="none" stroke="#fff" strokeOpacity="0.8" strokeWidth="1.5" />
        <circle cx="30" cy="420" r="230" fill="url(#disc-c)" />
        <circle cx="30" cy="420" r="230" fill="none" stroke="#fff" strokeOpacity="0.55" strokeWidth="1.2" />
      </svg>

      {/* Surface A: the broad swoosh from the top-left corner down toward the bottom-centre */}
      <svg
        className="hero-drift-2 absolute inset-0 h-full w-full"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden
      >
        <defs>
          <linearGradient id="surf-a" x1="0" y1="0" x2="0.9" y2="1">
            <stop offset="0" stopColor="#c6d4ff" stopOpacity="0.6" />
            <stop offset="0.55" stopColor="#d9d3fb" stopOpacity="0.38" />
            <stop offset="1" stopColor="#e9e3fb" stopOpacity="0.12" />
          </linearGradient>
        </defs>
        <path
          d="M-80 -60 H1020 C960 150 790 250 630 380 C480 505 340 650 120 735 C40 765 -30 790 -80 815 Z"
          fill="url(#surf-a)"
        />
        <path
          d="M1020 -60 C960 150 790 250 630 380 C480 505 340 650 120 735 C40 765 -30 790 -80 815"
          fill="none"
          stroke="#fff"
          strokeOpacity="0.8"
          strokeWidth="1.6"
        />
      </svg>

      {/* Surface B: a long crescent rolling left → right across the lower half */}
      <svg
        className="hero-drift-3 absolute inset-0 h-full w-full"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden
      >
        <defs>
          <linearGradient id="surf-b" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#b6c3fb" stopOpacity="0.42" />
            <stop offset="0.6" stopColor="#c9c4fb" stopOpacity="0.3" />
            <stop offset="1" stopColor="#dcd2fb" stopOpacity="0.2" />
          </linearGradient>
        </defs>
        <path
          d="M-80 470 C150 400 360 470 570 600 C730 700 970 740 1210 690 C1330 665 1430 630 1520 596 V980 H-80 Z"
          fill="url(#surf-b)"
        />
        <path
          d="M-80 470 C150 400 360 470 570 600 C730 700 970 740 1210 690 C1330 665 1430 630 1520 596"
          fill="none"
          stroke="#fff"
          strokeOpacity="0.85"
          strokeWidth="1.5"
        />
      </svg>

      {/* Surface C: pale lavender sheet in the upper-right */}
      <svg
        className="hero-drift-1 absolute inset-0 h-full w-full"
        style={{ animationDuration: '58s', animationDirection: 'alternate-reverse' }}
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden
      >
        <defs>
          <linearGradient id="surf-c" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#e2d9fb" stopOpacity="0.7" />
            <stop offset="1" stopColor="#f3efff" stopOpacity="0.25" />
          </linearGradient>
        </defs>
        <path
          d="M560 -60 C730 30 840 210 1040 262 C1210 306 1350 252 1520 150 V-60 Z"
          fill="url(#surf-c)"
        />
        <path
          d="M560 -60 C730 30 840 210 1040 262 C1210 306 1350 252 1520 150"
          fill="none"
          stroke="#fff"
          strokeOpacity="0.8"
          strokeWidth="1.4"
        />
      </svg>

      {/* Dotted corners: fixed-size CSS dot grids (so they never scale with the hero), fading out toward the middle */}
      <div
        aria-hidden
        className="hero-twinkle absolute right-[4%] top-[12%] h-[126px] w-[196px] max-md:hidden"
        style={{ ...DOTS, animationDuration: '5.5s', ...fade('to bottom left') }}
      />
      <div
        aria-hidden
        className="hero-twinkle absolute bottom-[30%] left-[0.5%] h-[112px] w-[112px] max-xl:hidden"
        style={{ ...DOTS, animationDuration: '7.5s', animationDelay: '-3s', ...fade('to top right') }}
      />
    </>
  )
}
