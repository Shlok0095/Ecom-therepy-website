/**
 * Faint enterprise-skyline silhouettes sitting behind the laptop: a soft, slightly blurred far row
 * and a crisper outlined mid row. Static on purpose — they are depth cues, never a focal point.
 */

type Tower = { x: number; w: number; h: number; top?: 'flat' | 'step' | 'antenna' }

const FAR: Tower[] = [
  { x: 30, w: 70, h: 190 },
  { x: 112, w: 58, h: 262 },
  { x: 182, w: 82, h: 214 },
  { x: 276, w: 72, h: 336 },
  { x: 360, w: 90, h: 244 },
  { x: 462, w: 60, h: 304 },
  { x: 534, w: 96, h: 204 },
  { x: 644, w: 70, h: 362 },
  { x: 728, w: 82, h: 252 },
  { x: 822, w: 60, h: 314 },
  { x: 894, w: 92, h: 206 },
]

const MID: Tower[] = [
  { x: 64, w: 86, h: 236, top: 'step' },
  { x: 322, w: 98, h: 358, top: 'step' },
  { x: 492, w: 78, h: 300, top: 'antenna' },
  { x: 692, w: 104, h: 420, top: 'flat' },
  { x: 852, w: 92, h: 276, top: 'step' },
]

const BASE = 480

function Silhouette({ t, outline }: { t: Tower; outline?: boolean }) {
  const y = BASE - t.h
  return (
    <g>
      <rect
        x={t.x}
        y={y}
        width={t.w}
        height={t.h}
        fill={outline ? 'url(#arch-glass)' : 'url(#arch-far)'}
        stroke={outline ? '#808080' : 'none'}
        strokeOpacity={outline ? 0.55 : 0}
        strokeWidth={1.2}
      />
      {outline && (
        <>
          <rect x={t.x} y={y} width={t.w} height={t.h} fill="url(#arch-windows)" />
          {/* vertical mullions */}
          <path
            d={`M${t.x + t.w * 0.33} ${y}V${BASE}M${t.x + t.w * 0.66} ${y}V${BASE}`}
            stroke="#808080"
            strokeOpacity="0.3"
            strokeWidth="1"
          />
        </>
      )}
      {t.top === 'step' && (
        <rect x={t.x + t.w * 0.18} y={y - 22} width={t.w * 0.64} height={22} fill="url(#arch-glass)" stroke="#808080" strokeOpacity="0.5" strokeWidth="1.1" />
      )}
      {t.top === 'antenna' && (
        <path d={`M${t.x + t.w / 2} ${y}V${y - 46}`} stroke="#808080" strokeOpacity="0.6" strokeWidth="1.6" strokeLinecap="round" />
      )}
    </g>
  )
}

export default function BackgroundArchitecture() {
  return (
    <div className="absolute bottom-[12%] right-[-6%] h-[52%] w-[66%] max-w-[1000px] opacity-75 max-md:bottom-[20%] max-md:right-[-24%] max-md:h-[34%] max-md:w-[130%] max-md:opacity-60">
      <svg viewBox="0 0 1000 480" preserveAspectRatio="xMaxYMax meet" className="absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <linearGradient id="arch-far" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#808080" stopOpacity="0.2" />
            <stop offset="1" stopColor="#808080" stopOpacity="0.05" />
          </linearGradient>
          <linearGradient id="arch-glass" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#808080" stopOpacity="0.06" />
            <stop offset="1" stopColor="#808080" stopOpacity="0.02" />
          </linearGradient>
          <pattern id="arch-windows" width="11" height="13" patternUnits="userSpaceOnUse">
            <rect x="2" y="3" width="6" height="7" rx="0.8" fill="#808080" fillOpacity="0.2" />
          </pattern>
          <linearGradient id="arch-mask-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff" />
            <stop offset="0.75" stopColor="#fff" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <mask id="arch-mask">
            <rect width="1000" height="480" fill="url(#arch-mask-grad)" />
          </mask>
        </defs>
        <g mask="url(#arch-mask)">
          {/* far row: blurred once (static, so rasterised once) */}
          <g style={{ filter: 'blur(1.6px)' }}>
            {FAR.map((t) => (
              <Silhouette key={t.x} t={t} />
            ))}
          </g>
          {MID.map((t) => (
            <Silhouette key={t.x} t={t} outline />
          ))}
        </g>
      </svg>
    </div>
  )
}
