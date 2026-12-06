import { memo } from 'react'

import { Canvas } from './kit'

const LAYERS: [string, number, boolean][] = [
  ['Onboarding', 0, false],
  ['Frame / Mobile', 1, false],
  ['Hero card', 1, true],
  ['CTA button', 2, false],
  ['Styles', 0, false],
  ['Colour / Primary', 1, false],
  ['Type / Display', 1, false],
]

const SWATCHES = ['#7658e8', '#a18bff', '#2fb7c9', '#151720', '#f5f5fa']

function Cursor({ className, name, color }: { className: string; name: string; color: string }) {
  return (
    <span className={`absolute z-20 ${className}`}>
      <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden>
        <path d="M2 1.5 14 7.2 8.4 8.8 6.6 14.4Z" fill={color} stroke="#fff" strokeWidth="1.2" strokeLinejoin="round" />
      </svg>
      <i className="ml-3 block rounded-md px-2 py-0.5 text-[10px] font-medium not-italic text-white" style={{ background: color }}>
        {name}
      </i>
    </span>
  )
}

function DesignScreen() {
  return (
    <Canvas className="bg-[#e7e9f1] text-[#2a3150]">
      {/* toolbar */}
      <div className="flex h-11 items-center gap-1.5 border-b border-[#d6d9e6] bg-white px-4">
        <span className="grid h-6 w-6 place-items-center rounded-md bg-[#151720] text-[11px] font-bold text-white">◆</span>
        {['↖', '▢', '✎', 'T', '◯'].map((t, i) => (
          <span key={t} className={`grid h-7 w-7 place-items-center rounded-md text-[13px] ${i === 0 ? 'bg-[#eee9ff] text-[#5b3fd0]' : 'text-[#6b7399]'}`}>
            {t}
          </span>
        ))}
        <span className="ml-4 text-[12px] font-medium text-[#1c2240]">Onboarding v3 · Hi-fi</span>
        <span className="ml-auto flex items-center gap-2.5">
          <span className="flex -space-x-1.5">
            {['#7658e8', '#2fb7c9', '#f59e0b'].map((c) => (
              <i key={c} className="h-6 w-6 rounded-full border-2 border-white" style={{ background: c }} />
            ))}
          </span>
          <span className="rounded-lg bg-[#7658e8] px-3.5 py-1.5 text-[11.5px] font-semibold text-white">Share</span>
        </span>
      </div>

      <div className="flex h-[556px]">
        {/* layers */}
        <div className="w-[188px] shrink-0 border-r border-[#d6d9e6] bg-white px-3 py-4 text-[12px]">
          <p className="mb-2.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#9096b8]">Layers</p>
          {LAYERS.map(([n, d, sel]) => (
            <p
              key={n}
              className={`flex items-center gap-2 rounded-md px-2 py-1.5 ${sel ? 'bg-[#eee9ff] font-medium text-[#5b3fd0]' : 'text-[#555e86]'}`}
              style={{ marginLeft: d * 12 }}
            >
              <span className={`h-2.5 w-2.5 rounded-[3px] border ${sel ? 'border-[#7658e8]' : 'border-[#b7bcd6]'}`} />
              {n}
            </p>
          ))}
        </div>

        {/* canvas */}
        <div className="relative min-w-0 flex-1 overflow-hidden bg-[radial-gradient(#c9cde0_1.2px,transparent_1.2px)] [background-size:22px_22px]">
          {/* wireframe frame */}
          <div className="absolute left-9 top-9">
            <p className="mb-1.5 text-[10px] text-[#8a92b8]">Mobile / Onboarding · wire</p>
            <div className="h-[330px] w-[170px] rounded-[22px] border border-[#cfd3e4] bg-white p-4">
              <i className="mx-auto mt-3 block h-14 w-14 rounded-2xl border-2 border-dashed border-[#c4c9e0]" />
              <i className="mx-auto mt-5 block h-2 w-24 rounded-full bg-[#d6d9e8]" />
              <i className="mx-auto mt-2 block h-2 w-16 rounded-full bg-[#e3e6f1]" />
              <i className="mt-8 block h-2 w-full rounded-full bg-[#e3e6f1]" />
              <i className="mt-2 block h-2 w-5/6 rounded-full bg-[#e3e6f1]" />
              <i className="mt-12 block h-9 w-full rounded-xl border-2 border-dashed border-[#c4c9e0]" />
            </div>
          </div>

          {/* hi-fi frame (selected) */}
          <div className="absolute left-[238px] top-[56px]">
            <p className="mb-1.5 text-[10px] text-[#5b3fd0]">Hero card</p>
            <div className="relative h-[210px] w-[300px]">
              <div className="h-full w-full overflow-hidden rounded-[20px] bg-[linear-gradient(135deg,#7658e8,#4b34a8)] p-5 shadow-[0_24px_40px_-20px_rgba(75,52,168,0.7)]">
                <i className="block h-8 w-8 rounded-xl bg-white/25" />
                <p className="mt-6 text-[22px] font-bold leading-tight text-white">Welcome aboard</p>
                <p className="mt-1.5 text-[11.5px] text-white/70">Set up your workspace in two minutes.</p>
                <span className="mt-5 inline-block rounded-lg bg-white px-4 py-2 text-[11.5px] font-semibold text-[#4b34a8]">Continue</span>
              </div>
              {/* selection */}
              <span className="pointer-events-none absolute -inset-1.5 rounded-[24px] border-[1.5px] border-[#5b8def]" />
              {['-left-2.5 -top-2.5', '-right-2.5 -top-2.5', '-bottom-2.5 -left-2.5', '-bottom-2.5 -right-2.5'].map((p) => (
                <i key={p} className={`absolute h-2.5 w-2.5 rounded-[3px] border-[1.5px] border-[#5b8def] bg-white ${p}`} />
              ))}
              <span className="absolute -bottom-7 left-1/2 -translate-x-1/2 rounded-md bg-[#5b8def] px-2 py-0.5 text-[10px] font-medium text-white">
                320 × 224
              </span>
            </div>
          </div>

          {/* styles board */}
          <div className="absolute left-[238px] top-[334px] w-[300px] rounded-2xl border border-[#d6d9e6] bg-white p-4">
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#9096b8]">Colour</p>
            <div className="mt-2.5 flex gap-2">
              {SWATCHES.map((c) => (
                <i key={c} className="h-9 flex-1 rounded-lg border border-black/5" style={{ background: c }} />
              ))}
            </div>
            <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#9096b8]">Type</p>
            <p className="mt-1 text-[32px] font-bold leading-none tracking-tight text-[#151720]">
              Aa <span className="text-[18px] font-medium text-[#6b7399]">Poppins</span>
            </p>
          </div>

          <Cursor className="left-[440px] top-[196px]" name="Rohan" color="#2fb7c9" />
          <Cursor className="left-[150px] top-[330px]" name="Aanya" color="#7658e8" />
        </div>

        {/* properties */}
        <div className="w-[188px] shrink-0 border-l border-[#d6d9e6] bg-white px-4 py-4 text-[11.5px]">
          <p className="mb-2.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#9096b8]">Design</p>
          <div className="grid grid-cols-2 gap-2 text-[#555e86]">
            {['X 238', 'Y 56', 'W 320', 'H 224'].map((v) => (
              <span key={v} className="rounded-md bg-[#f1f2f9] px-2.5 py-1.5">
                {v}
              </span>
            ))}
          </div>
          <p className="mb-2 mt-5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#9096b8]">Fill</p>
          <p className="flex items-center gap-2.5 rounded-md bg-[#f1f2f9] px-2.5 py-2 text-[#555e86]">
            <i className="h-4 w-4 rounded bg-[linear-gradient(135deg,#7658e8,#4b34a8)]" /> Primary gradient
          </p>
          <p className="mb-2 mt-5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#9096b8]">Effects</p>
          <p className="rounded-md bg-[#f1f2f9] px-2.5 py-2 text-[#555e86]">Shadow · 24 / 40</p>
          <p className="mb-2 mt-5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#9096b8]">Prototype</p>
          <p className="rounded-md bg-[#f1f2f9] px-2.5 py-2 text-[#555e86]">On click → Dashboard</p>
        </div>
      </div>
    </Canvas>
  )
}

export default memo(DesignScreen)
