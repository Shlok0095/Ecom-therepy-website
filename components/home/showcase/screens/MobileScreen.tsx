import { memo, type ReactNode } from 'react'

import { Canvas, Spark } from './kit'

function Phone({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div
      className={`absolute h-[500px] w-[250px] rounded-[38px] bg-[#0b0c14] p-[9px] shadow-[0_40px_70px_-24px_rgba(0,0,0,0.85),inset_0_0_0_1.5px_rgba(255,255,255,0.14)] ${className ?? ''}`}
    >
      <div className="relative h-full w-full overflow-hidden rounded-[30px] bg-white">
        <span className="absolute left-1/2 top-2 z-10 h-[18px] w-[72px] -translate-x-1/2 rounded-full bg-[#0b0c14]" />
        {children}
      </div>
    </div>
  )
}

const TILES: [string, string][] = [
  ['#7658e8', '#c4b5ff'],
  ['#0ea5a4', '#99f6e4'],
  ['#f97316', '#fed7aa'],
  ['#ec4899', '#fbcfe8'],
]

const TXNS: [string, string, string][] = [
  ['Figma', '-$15.00', '#f472b6'],
  ['Salary', '+$4,200', '#34d399'],
  ['Uber', '-$18.40', '#93c5fd'],
]

function MobileScreen() {
  return (
    <Canvas className="bg-[linear-gradient(135deg,#2e2a82_0%,#1b1a4d_55%,#10132b_100%)]">
      {/* backdrop light */}
      <div className="absolute -left-20 top-10 h-[360px] w-[360px] rounded-full bg-[#8a70f0]/25 blur-[90px]" />
      <div className="absolute -right-10 bottom-0 h-[320px] w-[320px] rounded-full bg-[#43d9e8]/15 blur-[90px]" />

      {/* copy */}
      <div className="absolute left-12 top-1/2 w-[270px] -translate-y-1/2">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#a99fff]">Cross-platform</p>
        <p className="mt-3 text-[34px] font-bold leading-[1.08] tracking-tight text-white">One codebase. Two native-feeling apps.</p>
        <div className="mt-6 flex flex-wrap gap-2 text-[12px] font-medium">
          {['iOS', 'Android', 'React Native', 'Offline-first'].map((t) => (
            <span key={t} className="rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-white/90">
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* phone: shop */}
      <Phone className="left-[340px] top-[56px] -rotate-[5deg]">
        <div className="px-4 pb-3 pt-9">
          <p className="text-[11px] text-[#8b90ad]">Good morning</p>
          <p className="text-[18px] font-bold text-[#14172b]">Discover</p>
          <div className="mt-3 rounded-xl bg-[#f0f1fa] px-3 py-2.5 text-[11px] text-[#9096b8]">Search products…</div>
          <div className="mt-3 flex gap-2 text-[10.5px]">
            {['All', 'New', 'Sale', 'Top'].map((c, i) => (
              <span key={c} className={`rounded-full px-3 py-1 ${i === 0 ? 'bg-[#7658e8] text-white' : 'bg-[#f0f1fa] text-[#6b7399]'}`}>
                {c}
              </span>
            ))}
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2.5">
            {TILES.map(([a, b], i) => (
              <div key={i} className="rounded-2xl bg-[#f6f7fd] p-2">
                <i className="block h-[86px] rounded-xl" style={{ background: `linear-gradient(135deg, ${a}, ${b})` }} />
                <i className="mt-2 block h-1.5 w-14 rounded-full bg-[#d4d8ee]" />
                <p className="mt-1.5 text-[11px] font-semibold text-[#14172b]">${(24 + i * 11).toFixed(0)}.00</p>
              </div>
            ))}
          </div>
        </div>
        <div className="absolute inset-x-0 bottom-0 flex justify-around border-t border-[#eceef8] bg-white py-3">
          {[0, 1, 2, 3].map((i) => (
            <i key={i} className={`h-4 w-4 rounded-md ${i === 0 ? 'bg-[#7658e8]' : 'bg-[#d4d8ee]'}`} />
          ))}
        </div>
      </Phone>

      {/* phone: wallet */}
      <Phone className="left-[618px] top-[44px] rotate-[5deg]">
        <div className="h-full bg-[#10132b] px-4 pt-9">
          <p className="text-[11px] text-[#8d93bd]">Total balance</p>
          <p className="text-[28px] font-bold tracking-tight text-white">$12,480</p>
          <p className="text-[10.5px] text-[#34d399]">▲ 4.2% this week</p>
          <Spark data={[20, 26, 22, 30, 28, 36, 33, 42, 40, 48]} w={212} h={78} color="#a18bff" gid="mb-wallet" className="mt-2" />
          <div className="mt-3 grid grid-cols-3 gap-2">
            {['Send', 'Request', 'Top up'].map((a) => (
              <span key={a} className="rounded-xl bg-white/[0.08] py-2.5 text-center text-[10.5px] font-medium text-white">
                {a}
              </span>
            ))}
          </div>
          <p className="mb-2 mt-4 text-[10.5px] font-semibold uppercase tracking-wider text-[#8d93bd]">Recent</p>
          {TXNS.map(([n, v, c]) => (
            <div key={n} className="flex items-center gap-2.5 border-t border-white/[0.07] py-2.5">
              <i className="h-7 w-7 rounded-full" style={{ background: c }} />
              <span className="flex-1 text-[11.5px] font-medium text-white">{n}</span>
              <span className={`text-[11.5px] font-semibold ${v.startsWith('+') ? 'text-[#34d399]' : 'text-white'}`}>{v}</span>
            </div>
          ))}
        </div>
      </Phone>
    </Canvas>
  )
}

export default memo(MobileScreen)
