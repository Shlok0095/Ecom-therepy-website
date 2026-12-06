import { memo } from 'react'

import { Canvas, Ring } from './kit'

const SUITES: [string, string, number][] = [
  ['Unit tests', '1,248 / 1,248', 100],
  ['Integration', '436 / 436', 100],
  ['End-to-end', '312 / 312', 100],
  ['Accessibility', '86 / 86', 100],
  ['Load test · 10×', 'p95 118ms', 96],
]

const OWASP = ['A01', 'A02', 'A03', 'A04', 'A05', 'A06', 'A07', 'A08', 'A09', 'A10']

const FINDINGS: [string, number, string][] = [
  ['Critical', 0, '#34d399'],
  ['High', 0, '#34d399'],
  ['Medium', 2, '#f5b94a'],
  ['Low', 5, '#7c8aa5'],
]

function QaScreen() {
  return (
    <Canvas className="bg-[#0e1117] text-[#bcc3d3]">
      {/* header */}
      <div className="flex h-12 items-center gap-4 border-b border-white/[0.06] px-5">
        <span className="flex items-center gap-2 text-[13px] font-semibold text-white">
          <span className="grid h-6 w-6 place-items-center rounded-md bg-[#b45309] text-[12px]">✓</span>
          Quality gate
        </span>
        <span className="rounded-md bg-white/[0.06] px-2.5 py-1 text-[11px]">release/2.14</span>
        <span className="ml-auto flex items-center gap-2 rounded-full bg-[#34d399]/12 px-3.5 py-1.5 text-[11.5px] font-medium text-[#34d399] ring-1 ring-[#34d399]/30">
          ● Gate open · ready to release
        </span>
      </div>

      <div className="grid h-[552px] grid-cols-[310px_1fr] gap-4 p-5">
        {/* suites */}
        <div className="flex flex-col rounded-xl border border-white/[0.07] bg-[#141922] p-4">
          <p className="text-[12px] font-semibold text-white">Test suites</p>
          <div className="mt-3 space-y-4">
            {SUITES.map(([n, v, p]) => (
              <div key={n}>
                <div className="flex items-center justify-between text-[11.5px]">
                  <span className="flex items-center gap-2 text-white">
                    <span className="text-[#34d399]">✓</span> {n}
                  </span>
                  <span className="text-[#7c8aa5]">{v}</span>
                </div>
                <div className="mt-2 h-1.5 rounded-full bg-white/[0.07]">
                  <i className="block h-full rounded-full bg-gradient-to-r from-[#34d399] to-[#43d9e8]" style={{ width: `${p}%` }} />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-auto flex items-center gap-4 rounded-xl bg-white/[0.04] p-3.5">
            <Ring value={94} size={64} stroke={6} color="#43d9e8">
              <span className="text-[15px] font-semibold text-white">94%</span>
            </Ring>
            <span className="leading-tight">
              <span className="block text-[12px] font-medium text-white">Code coverage</span>
              <span className="text-[10.5px] text-[#7c8aa5]">+2.1% this sprint</span>
            </span>
          </div>
        </div>

        {/* security */}
        <div className="flex flex-col gap-4">
          <div className="rounded-xl border border-white/[0.07] bg-[#141922] p-4">
            <div className="flex items-center justify-between">
              <p className="text-[12px] font-semibold text-white">Security scan</p>
              <span className="text-[10.5px] text-[#7c8aa5]">SAST · DAST · dependencies · 2 min ago</span>
            </div>
            <div className="mt-3 grid grid-cols-4 gap-2.5">
              {FINDINGS.map(([l, n, c]) => (
                <div key={l} className="rounded-lg border border-white/[0.07] bg-white/[0.03] p-3">
                  <p className="text-[10.5px] text-[#7c8aa5]">{l}</p>
                  <p className="mt-1 text-[24px] font-semibold" style={{ color: c }}>
                    {n}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex-1 rounded-xl border border-white/[0.07] bg-[#141922] p-4">
            <div className="flex items-center justify-between">
              <p className="text-[12px] font-semibold text-white">OWASP Top 10 coverage</p>
              <span className="text-[10.5px] text-[#34d399]">10 / 10 reviewed</span>
            </div>
            <div className="mt-3 grid grid-cols-5 gap-3">
              {OWASP.map((id) => (
                <div key={id} className="flex items-center justify-between rounded-lg border border-[#34d399]/20 bg-[#34d399]/[0.06] px-3 py-4 text-[11.5px]">
                  <span className="font-medium text-white">{id}</span>
                  <span className="text-[#34d399]">✓</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-xl border border-white/[0.07] bg-[#141922] p-4 text-[11.5px]">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#f5b94a]/15 text-[18px] text-[#f5b94a]">⛨</span>
            <span className="leading-snug">
              <span className="block font-medium text-white">2 medium findings queued</span>
              <span className="text-[#7c8aa5]">Auto-ticketed with fix guidance · target 48h</span>
            </span>
          </div>
        </div>
      </div>
    </Canvas>
  )
}

export default memo(QaScreen)
