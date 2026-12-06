import { memo } from 'react'

import { Avatar, Canvas, Spark } from './kit'

const NAV = ['Overview', 'Customers', 'Billing', 'Roles & access', 'Audit log', 'Settings']

const KPIS: [string, string, string][] = [
  ['MRR', '$48.2k', '+12.4%'],
  ['Active tenants', '128', '+9'],
  ['Net churn', '1.2%', '-0.3%'],
]

const TENANTS: [string, string, string, string, string, string, string][] = [
  ['Northwind', 'NW', '#7658e8', 'Enterprise', '240', '$9,600', 'Active'],
  ['Globex', 'GX', '#2fb7c9', 'Team', '64', '$2,560', 'Active'],
  ['Initech', 'IN', '#f59e0b', 'Pro', '18', '$720', 'Trial'],
  ['Umbrella', 'UM', '#ec4899', 'Enterprise', '412', '$16,480', 'Active'],
]

const PLAN: Record<string, string> = {
  Enterprise: 'bg-[#7658e8]/25 text-[#c4b5ff]',
  Team: 'bg-[#2fb7c9]/20 text-[#7fe2ee]',
  Pro: 'bg-white/10 text-[#c5cad6]',
}

const MRR = [22, 24, 23, 27, 29, 28, 33, 36, 35, 40, 44, 48]

function SaasScreen() {
  return (
    <Canvas className="flex bg-[#11131d] text-[#c9cde0]">
      {/* sidebar */}
      <aside className="flex w-[176px] shrink-0 flex-col border-r border-white/[0.06] bg-[#0e1018] px-3 py-4">
        <div className="mb-5 flex items-center gap-2 px-2">
          <span className="grid h-7 w-7 place-items-center rounded-lg bg-gradient-to-br from-[#8a70f0] to-[#5b3fd0] text-[13px] font-bold text-white">
            a
          </span>
          <span className="text-[14px] font-semibold text-white">Atlas</span>
        </div>
        {NAV.map((n, i) => (
          <p
            key={n}
            className={`mb-0.5 flex items-center gap-2.5 rounded-lg px-3 py-2 text-[12.5px] ${i === 0 ? 'bg-[#7658e8]/20 text-white' : 'text-[#8a90aa]'}`}
          >
            <span className={`h-3.5 w-3.5 rounded-[4px] ${i === 0 ? 'bg-[#a18bff]' : 'bg-white/15'}`} />
            {n}
          </p>
        ))}
        <div className="mt-auto flex items-center gap-2.5 rounded-xl bg-white/[0.04] p-2.5">
          <Avatar label="AK" from="#8a70f0" to="#2fb7c9" size={28} />
          <span className="leading-tight">
            <span className="block text-[11.5px] font-medium text-white">Aanya K.</span>
            <span className="text-[10px] text-[#7c829d]">Owner</span>
          </span>
        </div>
      </aside>

      <main className="min-w-0 flex-1 px-6 py-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[19px] font-semibold text-white">Overview</p>
            <p className="mt-1 text-[11px] text-[#7c829d]">Multi-tenant revenue and usage, last 12 months</p>
          </div>
          <div className="flex items-center gap-2 text-[11px]">
            <span className="rounded-lg border border-white/10 px-3 py-1.5 text-[#aab0c6]">All tenants ▾</span>
            <span className="rounded-lg bg-[#7658e8] px-3 py-1.5 font-medium text-white">Export</span>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-3">
          {KPIS.map(([l, v, d]) => (
            <div key={l} className="rounded-xl border border-white/[0.07] bg-[#171a27] p-4">
              <p className="text-[11px] text-[#7c829d]">{l}</p>
              <p className="mt-2 text-[24px] font-semibold tracking-tight text-white">{v}</p>
              <p className="mt-1.5 text-[11px] text-[#43d9e8]">{d} <span className="text-[#6b718c]">vs last month</span></p>
            </div>
          ))}
        </div>

        <div className="mt-3 grid grid-cols-[1fr_200px] gap-3">
          <div className="rounded-xl border border-white/[0.07] bg-[#171a27] p-4">
            <div className="flex items-center justify-between text-[11.5px]">
              <span className="font-medium text-white">Monthly recurring revenue</span>
              <span className="text-[#7c829d]">$k</span>
            </div>
            <Spark data={MRR} w={470} h={120} color="#a18bff" gid="saas-mrr" strokeWidth={2.4} className="mt-2" />
          </div>
          <div className="rounded-xl border border-white/[0.07] bg-[#171a27] p-4">
            <p className="text-[11.5px] font-medium text-white">Plan mix</p>
            {[
              ['Enterprise', 52, '#7658e8'],
              ['Team', 31, '#2fb7c9'],
              ['Pro', 17, '#6b718c'],
            ].map(([l, v, c]) => (
              <div key={l as string} className="mt-3.5">
                <div className="flex justify-between text-[10.5px] text-[#8a90aa]">
                  <span>{l}</span>
                  <span>{v}%</span>
                </div>
                <div className="mt-1.5 h-1.5 rounded-full bg-white/[0.07]">
                  <i className="block h-full rounded-full" style={{ width: `${v}%`, background: c as string }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-3 overflow-hidden rounded-xl border border-white/[0.07] bg-[#171a27]">
          <div className="grid grid-cols-[1.5fr_1fr_.6fr_.8fr_.7fr] px-4 py-2.5 text-[10px] uppercase tracking-[0.1em] text-[#6b718c]">
            <span>Tenant</span>
            <span>Plan</span>
            <span>Seats</span>
            <span>MRR</span>
            <span>Status</span>
          </div>
          {TENANTS.map(([name, ab, c, plan, seats, mrr, st]) => (
            <div key={name} className="grid grid-cols-[1.5fr_1fr_.6fr_.8fr_.7fr] items-center border-t border-white/[0.05] px-4 py-2 text-[12px]">
              <span className="flex items-center gap-2.5 font-medium text-white">
                <Avatar label={ab} from={c} to={c} size={22} />
                {name}
              </span>
              <span>
                <i className={`rounded-md px-2 py-0.5 text-[10.5px] not-italic ${PLAN[plan]}`}>{plan}</i>
              </span>
              <span className="text-[#aab0c6]">{seats}</span>
              <span className="text-white">{mrr}</span>
              <span className={st === 'Active' ? 'text-[#43d9e8]' : 'text-[#f5b94a]'}>● {st}</span>
            </div>
          ))}
        </div>
      </main>
    </Canvas>
  )
}

export default memo(SaasScreen)
