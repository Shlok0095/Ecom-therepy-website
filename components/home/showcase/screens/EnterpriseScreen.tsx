import { memo } from 'react'

import { Avatar, Canvas } from './kit'

/** Enterprise operations console: a light interface, so this slide reads differently from the dark ones. */
type Card = [id: string, title: string, owner: string, c: string, chip: string, tone: 'ok' | 'warn' | 'info']

const COLS: { name: string; count: number; cards: Card[] }[] = [
  {
    name: 'New',
    count: 12,
    cards: [
      ['PO-4821', 'Vendor onboarding: Delta Freight', 'RM', '#6366f1', 'Due 12 Mar', 'info'],
      ['PO-4822', 'Bulk price list import', 'SK', '#0ea5a4', 'Due 14 Mar', 'info'],
      ['PO-4826', 'Warehouse transfer request', 'AN', '#f59e0b', 'Due 15 Mar', 'info'],
    ],
  },
  {
    name: 'In review',
    count: 8,
    cards: [
      ['PO-4807', 'Contract renewal: Helix Labs', 'AN', '#f59e0b', 'Legal', 'warn'],
      ['PO-4811', 'Stock adjustment, Pune DC', 'RM', '#6366f1', 'Finance', 'warn'],
    ],
  },
  {
    name: 'Approved',
    count: 21,
    cards: [
      ['PO-4790', 'Q1 replenishment plan', 'SK', '#0ea5a4', 'Ready', 'ok'],
      ['PO-4795', 'Supplier scorecard sync', 'RM', '#6366f1', 'Ready', 'ok'],
      ['PO-4798', 'Cold-chain SLA update', 'AN', '#f59e0b', 'Ready', 'ok'],
    ],
  },
  {
    name: 'Shipped',
    count: 164,
    cards: [
      ['PO-4755', 'APAC fulfilment batch', 'SK', '#0ea5a4', 'Done', 'ok'],
      ['PO-4761', 'Returns reconciliation', 'AN', '#f59e0b', 'Done', 'ok'],
    ],
  },
]

const CHIP = {
  ok: 'bg-emerald-50 text-emerald-700',
  warn: 'bg-amber-50 text-amber-700',
  info: 'bg-indigo-50 text-indigo-600',
}

const BARS = [38, 52, 44, 63, 58, 74, 69]

function EnterpriseScreen() {
  return (
    <Canvas className="bg-[#eef1f8] text-[#2a3150]">
      {/* top bar */}
      <div className="flex h-14 items-center gap-6 border-b border-[#dde2f0] bg-white px-6">
        <span className="flex items-center gap-2 text-[14px] font-semibold text-[#1c2240]">
          <span className="grid h-7 w-7 place-items-center rounded-lg bg-[#4f46e5] text-[12px] font-bold text-white">F</span>
          Foundry ERP
        </span>
        <nav className="flex gap-1 text-[12.5px] text-[#68709a]">
          {['Orders', 'Inventory', 'Workflows', 'Suppliers', 'Reports'].map((t, i) => (
            <span key={t} className={`rounded-lg px-3 py-2 ${i === 0 ? 'bg-[#eef0ff] font-semibold text-[#4f46e5]' : ''}`}>
              {t}
            </span>
          ))}
        </nav>
        <span className="ml-auto flex items-center gap-3 text-[12px]">
          <span className="w-44 rounded-lg border border-[#dde2f0] px-3 py-1.5 text-[#99a0c2]">Search orders…</span>
          <Avatar label="RM" from="#6366f1" to="#4f46e5" size={28} />
        </span>
      </div>

      <div className="flex h-[544px] gap-4 p-5">
        {/* pipeline */}
        <div className="grid min-w-0 flex-1 grid-cols-4 gap-3">
          {COLS.map((col) => (
            <div key={col.name} className="rounded-xl bg-[#e3e8f5] p-2.5">
              <p className="mb-2.5 flex items-center justify-between px-1 text-[12px] font-semibold text-[#434b72]">
                {col.name}
                <span className="rounded-md bg-white px-1.5 py-0.5 text-[10.5px] text-[#68709a]">{col.count}</span>
              </p>
              <div className="space-y-2.5">
                {col.cards.map(([id, title, owner, c, chip, tone]) => (
                  <div key={id} className="rounded-lg border border-[#dde2f0] bg-white p-3 shadow-[0_6px_14px_-10px_rgba(40,50,110,0.5)]">
                    <p className="text-[10px] font-medium tracking-wide text-[#8a92b8]">{id}</p>
                    <p className="mt-1.5 text-[12.5px] font-medium leading-snug text-[#1c2240]">{title}</p>
                    <div className="mt-3 flex items-center justify-between">
                      <i className={`rounded-md px-2 py-0.5 text-[10px] font-medium not-italic ${CHIP[tone]}`}>{chip}</i>
                      <Avatar label={owner} from={c} to={c} size={20} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* right rail */}
        <div className="flex w-[210px] shrink-0 flex-col gap-3">
          <div className="rounded-xl border border-[#dde2f0] bg-white p-4">
            <p className="text-[12px] font-semibold text-[#1c2240]">Approvals waiting</p>
            <p className="mt-1 text-[26px] font-bold tracking-tight text-[#4f46e5]">7</p>
            {['Helix Labs contract', 'Pune DC stock', 'Delta Freight'].map((a) => (
              <p key={a} className="mt-2 flex items-center gap-2 border-t border-[#eef0f8] pt-2 text-[11.5px] text-[#555e86]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#f59e0b]" />
                {a}
              </p>
            ))}
          </div>
          <div className="flex-1 rounded-xl border border-[#dde2f0] bg-white p-4">
            <p className="text-[12px] font-semibold text-[#1c2240]">Throughput</p>
            <p className="text-[10.5px] text-[#8a92b8]">orders / day, last 7 days</p>
            <div className="mt-4 flex h-24 items-end gap-2">
              {BARS.map((h, i) => (
                <i
                  key={i}
                  className="block flex-1 rounded-t-md"
                  style={{ height: `${h}%`, background: i === BARS.length - 1 ? '#4f46e5' : '#c7cdf2' }}
                />
              ))}
            </div>
            <p className="mt-3 text-[11px] text-[#0f9d8e]">▲ 18% faster cycle time</p>
          </div>
        </div>
      </div>
    </Canvas>
  )
}

export default memo(EnterpriseScreen)
