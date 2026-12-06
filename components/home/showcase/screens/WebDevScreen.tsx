import { memo } from 'react'

import { Canvas, Lights, Ring } from './kit'

/* Token colours for the editor. */
const K = 'text-[#c4a7ff]' // keyword
const S = 'text-[#7ee0a8]' // string
const F = 'text-[#6fd6ef]' // function / component
const C = 'text-[#5d6785]' // comment
const T = 'text-[#f48fb1]' // tag
const A = 'text-[#ffb870]' // attribute
const P = 'text-[#d6dcf0]' // plain

type Tok = [string, string]
const CODE: Tok[][] = [
  [['import ', K], ['{ Hero } ', P], ['from ', K], ["'@/components/Hero'", S]],
  [['import ', K], ['{ getPlans } ', P], ['from ', K], ["'@/lib/api'", S]],
  [],
  [['export const ', K], ['metadata ', P], ['= { title: ', P], ["'Acme: ship faster'", S], [' }', P]],
  [],
  [['export default async function ', K], ['Home', F], ['() {', P]],
  [['  const ', K], ['plans = ', P], ['await ', K], ['getPlans', F], ['()', P]],
  [['  // streamed from the edge, cached for 60s', C]],
  [['  return (', P]],
  [['    <', P], ['main ', T], ['className', A], ['=', P], ['"grid gap-16"', S], ['>', P]],
  [['      <', P], ['Hero ', T], ['headline', A], ['=', P], ['"Ship faster."', S], [' />', P]],
  [['      <', P], ['Pricing ', T], ['plans', A], ['={plans} />', P]],
  [['    </', P], ['main', T], ['>', P]],
  [['  )', P]],
  [['}', P]],
]

const FILES: [string, number, boolean][] = [
  ['app', 0, false],
  ['page.tsx', 1, true],
  ['layout.tsx', 1, false],
  ['globals.css', 1, false],
  ['components', 0, false],
  ['Hero.tsx', 1, false],
  ['Pricing.tsx', 1, false],
  ['lib', 0, false],
  ['api.ts', 1, false],
  ['package.json', 0, false],
]

const SCORES: [string, number][] = [
  ['Performance', 98],
  ['Accessibility', 100],
  ['Best practices', 100],
  ['SEO', 100],
]

function WebDevScreen() {
  return (
    <Canvas className="bg-[#0d1220] text-[#c9d1e8]">
      {/* title / tab bar */}
      <div className="flex h-10 items-center gap-4 border-b border-white/[0.06] bg-[#0a0e19] px-4">
        <Lights />
        <div className="flex h-full items-end gap-1 pl-3 text-[12px]">
          <span className="flex h-8 items-center rounded-t-md bg-[#0d1220] px-4 text-white">page.tsx</span>
          <span className="flex h-8 items-center px-4 text-[#6b7699]">Hero.tsx</span>
          <span className="flex h-8 items-center px-4 text-[#6b7699]">layout.tsx</span>
        </div>
        <span className="ml-auto rounded-md bg-white/[0.05] px-3 py-1.5 text-[11px] text-[#8b96b8]">localhost:3000</span>
      </div>

      <div className="flex h-[536px]">
        {/* explorer */}
        <div className="w-[172px] shrink-0 border-r border-white/[0.06] bg-[#0b0f1b] px-3 py-4 text-[12px]">
          <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#58638a]">Explorer</p>
          {FILES.map(([name, depth, active]) => (
            <p
              key={name}
              className={`flex items-center gap-2 rounded px-2 py-[5px] ${depth ? 'ml-3' : ''} ${active ? 'bg-[#7658e8]/20 text-white' : 'text-[#8b96b8]'}`}
            >
              <span className={`h-1.5 w-1.5 rounded-sm ${depth ? 'bg-[#43d9e8]/70' : 'bg-[#a18bff]/70'}`} />
              {name}
            </p>
          ))}
        </div>

        {/* editor */}
        <div className="min-w-0 flex-1 overflow-hidden px-2 py-4 font-mono text-[12.5px] leading-[22px]">
          {CODE.map((line, i) => (
            <div key={i} className={`flex ${i === 10 ? 'bg-[#7658e8]/[0.14]' : ''}`}>
              <span className="w-9 shrink-0 select-none pr-4 text-right text-[#454e70]">{i + 1}</span>
              <span className="whitespace-pre">
                {line.map(([text, cls], j) => (
                  <span key={j} className={cls}>
                    {text}
                  </span>
                ))}
              </span>
            </div>
          ))}
          <div className="ml-9 mt-5 rounded-md border border-[#34d399]/25 bg-[#34d399]/[0.07] px-3 py-2 font-sans text-[11.5px] text-[#7ee0a8]">
            ✓ Compiled successfully in 412ms · 0 type errors
          </div>
        </div>

        {/* live preview */}
        <div className="w-[330px] shrink-0 border-l border-white/[0.06] bg-[#0a0e19] p-4">
          <div className="overflow-hidden rounded-xl border border-white/10 bg-[#f6f7ff] shadow-[0_18px_40px_-20px_rgba(0,0,0,0.8)]">
            <div className="flex items-center gap-2 border-b border-black/5 bg-[#e9ebf7] px-3 py-2">
              <Lights className="scale-75" />
              <span className="ml-1 flex-1 rounded bg-white px-2 py-1 text-[10px] text-[#6b7399]">acme.dev</span>
            </div>
            <div className="px-5 pb-5 pt-4">
              <div className="flex items-center justify-between">
                <i className="h-3 w-12 rounded-full bg-[#2b2f4a]" />
                <span className="flex gap-2">
                  <i className="h-1.5 w-7 rounded-full bg-[#c4c9e6]" />
                  <i className="h-1.5 w-7 rounded-full bg-[#c4c9e6]" />
                </span>
              </div>
              <p className="mt-5 text-[26px] font-bold leading-[1.05] tracking-tight text-[#14172b]">
                Ship <span className="bg-gradient-to-r from-[#7658e8] to-[#2fb7c9] bg-clip-text text-transparent">faster.</span>
              </p>
              <i className="mt-3 block h-1.5 w-40 rounded-full bg-[#c4c9e6]" />
              <i className="mt-1.5 block h-1.5 w-28 rounded-full bg-[#d8dcf0]" />
              <span className="mt-4 inline-block rounded-lg bg-[#7658e8] px-4 py-2 text-[11px] font-semibold text-white">Get started</span>
              <div className="mt-5 grid grid-cols-3 gap-2">
                {['#7658e8', '#2fb7c9', '#f59e0b'].map((c) => (
                  <div key={c} className="rounded-lg border border-black/5 bg-white p-2">
                    <i className="mb-2 block h-4 w-4 rounded" style={{ background: c }} />
                    <i className="block h-1 w-full rounded-full bg-[#d8dcf0]" />
                    <i className="mt-1 block h-1 w-2/3 rounded-full bg-[#e6e9f6]" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          <p className="mb-2 mt-4 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#58638a]">Lighthouse</p>
          <div className="grid grid-cols-4 gap-2">
            {SCORES.map(([label, v]) => (
              <div key={label} className="flex flex-col items-center gap-1.5">
                <Ring value={v} size={42} stroke={4} color="#34d399">
                  <span className="text-[12px] font-semibold text-[#7ee0a8]">{v}</span>
                </Ring>
                <span className="text-center text-[8.5px] leading-tight text-[#6b7699]">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* status bar */}
      <div className="absolute inset-x-0 bottom-0 flex h-6 items-center gap-5 bg-[#7658e8] px-4 text-[10.5px] text-white/90">
        <span>main</span>
        <span>TypeScript · strict</span>
        <span>0 errors</span>
        <span className="ml-auto">Ln 11, Col 8</span>
        <span>UTF-8</span>
      </div>
    </Canvas>
  )
}

export default memo(WebDevScreen)
