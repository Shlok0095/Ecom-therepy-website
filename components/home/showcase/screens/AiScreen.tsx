import { memo } from 'react'

import { Canvas, Spark } from './kit'

const TRAIN = [92, 70, 55, 44, 36, 30, 26, 23, 21, 19, 18, 17]
const VAL = [95, 76, 61, 50, 43, 38, 34, 32, 30, 29, 28, 28]

/** Deterministic point clusters for the embedding view (no runtime randomness, so SSR and client agree). */
const CLUSTERS: [number, number, string][] = [
  [58, 52, '#a18bff'],
  [138, 40, '#43d9e8'],
  [96, 104, '#f472b6'],
]
const DOTS = CLUSTERS.flatMap(([cx, cy, c], k) =>
  Array.from({ length: 16 }, (_, i) => {
    const a = (i * 2.399 + k) % (Math.PI * 2)
    const r = 4 + ((i * 7 + k * 3) % 17)
    return [cx + Math.cos(a) * r * 1.5, cy + Math.sin(a) * r, c] as const
  })
)

function AiScreen() {
  return (
    <Canvas className="flex bg-[#100e1c] text-[#c9c5e0]">
      {/* chat */}
      <div className="flex w-[560px] shrink-0 flex-col border-r border-white/[0.06]">
        <div className="flex h-12 items-center gap-3 border-b border-white/[0.06] px-5">
          <span className="grid h-7 w-7 place-items-center rounded-lg bg-gradient-to-br from-[#a855f7] to-[#6366f1] text-[13px] text-white">✦</span>
          <span className="leading-tight">
            <span className="block text-[13px] font-semibold text-white">Insight assistant</span>
            <span className="text-[10px] text-[#8c86ad]">fine-tuned on your data · private</span>
          </span>
          <span className="ml-auto rounded-md bg-white/[0.06] px-2.5 py-1 text-[10.5px]">llm-v3 · RAG</span>
        </div>

        <div className="flex-1 space-y-4 px-6 py-5">
          <div className="ml-auto max-w-[360px] rounded-2xl rounded-br-md bg-[#6d4be0] px-4 py-3 text-[12.5px] leading-relaxed text-white">
            Summarise the main churn drivers for Q3 and suggest what to fix first.
          </div>

          <div className="max-w-[460px]">
            <div className="rounded-2xl rounded-bl-md bg-white/[0.06] px-4 py-3.5 text-[12.5px] leading-relaxed text-[#ddd9f1]">
              <p className="font-medium text-white">Three drivers explain 71% of Q3 churn:</p>
              <ol className="mt-2 space-y-1.5 pl-4 [list-style:decimal]">
                <li>Onboarding drop-off in week one (34%)</li>
                <li>Slow report exports on large accounts (22%)</li>
                <li>Missing SSO for enterprise trials (15%)</li>
              </ol>
              <p className="mt-2.5">
                Start with onboarding: a guided checklist is projected to recover ~9% of at-risk accounts.
                <i className="ml-1 inline-block h-3.5 w-1.5 translate-y-0.5 bg-[#c4b5ff] not-italic" />
              </p>
            </div>
            <div className="mt-2 flex gap-2 text-[10.5px] text-[#a99fd6]">
              {['crm_export.csv', 'tickets.db', 'usage_events'].map((s) => (
                <span key={s} className="rounded-md border border-white/10 px-2 py-1">
                  ⎘ {s}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mx-5 mb-3 flex flex-wrap gap-2 text-[11px] text-[#b3aadf]">
          {['Show churn by segment', 'Draft retention emails', 'Forecast Q4'].map((s) => (
            <span key={s} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5">
              {s}
            </span>
          ))}
        </div>
        <div className="mx-5 mb-5 flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-[12px] text-[#8c86ad]">
          Ask about your data…
          <span className="ml-auto grid h-7 w-7 place-items-center rounded-lg bg-gradient-to-br from-[#a855f7] to-[#6366f1] text-white">↑</span>
        </div>
      </div>

      {/* model panel */}
      <div className="min-w-0 flex-1 space-y-3 p-5">
        <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#8c86ad]">Model performance</p>
        <div className="grid grid-cols-3 gap-2.5">
          {[
            ['Accuracy', '96.4%'],
            ['F1 score', '0.94'],
            ['Latency', '82ms'],
          ].map(([l, v]) => (
            <div key={l} className="rounded-xl border border-white/[0.07] bg-white/[0.04] p-3">
              <p className="text-[10px] text-[#8c86ad]">{l}</p>
              <p className="mt-1.5 text-[19px] font-semibold text-white">{v}</p>
            </div>
          ))}
        </div>

        <div className="rounded-xl border border-white/[0.07] bg-white/[0.04] p-4">
          <div className="flex items-center justify-between text-[11px]">
            <span className="font-medium text-white">Training loss</span>
            <span className="flex gap-3 text-[10px] text-[#8c86ad]">
              <span className="text-[#c4b5ff]">● train</span>
              <span className="text-[#43d9e8]">● validation</span>
            </span>
          </div>
          <div className="relative mt-2">
            <Spark data={TRAIN} w={296} h={92} color="#a18bff" gid="ai-train" area={false} min={10} max={100} />
            <Spark data={VAL} w={296} h={92} color="#43d9e8" gid="ai-val" area={false} min={10} max={100} className="absolute inset-0" />
          </div>
        </div>

        <div className="rounded-xl border border-white/[0.07] bg-white/[0.04] p-4">
          <p className="text-[11px] font-medium text-white">Embedding clusters</p>
          <svg viewBox="0 0 196 140" className="mt-1 h-[140px] w-full" aria-hidden>
            {DOTS.map(([x, y, c], i) => (
              <circle key={i} cx={x} cy={y} r="2.6" fill={c} fillOpacity="0.85" />
            ))}
          </svg>
        </div>
      </div>
    </Canvas>
  )
}

export default memo(AiScreen)
