import { memo } from 'react'

import { Avatar, Canvas, Spark } from './kit'

/** 30 days of uptime; one short degraded day (deterministic). */
const DAYS = Array.from({ length: 30 }, (_, i) => (i === 11 ? 'warn' : 'ok'))

const TICKETS: [string, string, string, string, string, string][] = [
  ['P1', 'Checkout latency spike', '12m', 'RK', '#14b8a6', 'bg-rose-500/20 text-rose-300'],
  ['P2', 'Webhook retries failing', '1h 40m', 'SM', '#a78bfa', 'bg-amber-500/20 text-amber-300'],
  ['P2', 'Export timeout, large tenant', '2h 15m', 'AN', '#f59e0b', 'bg-amber-500/20 text-amber-300'],
  ['P3', 'Update onboarding copy', '1d', 'RK', '#14b8a6', 'bg-sky-500/20 text-sky-300'],
]

const WINDOWS: [string, string][] = [
  ['Sun 02:00', 'Security patch window'],
  ['Mon 10:30', 'Dependency updates'],
  ['Wed 01:00', 'Backup restore drill'],
]

function SupportScreen() {
  return (
    <Canvas className="bg-[#0b1413] text-[#b3c4c1]">
      {/* header */}
      <div className="flex h-12 items-center gap-4 border-b border-white/[0.06] px-5">
        <span className="flex items-center gap-2 text-[13px] font-semibold text-white">
          <span className="grid h-6 w-6 place-items-center rounded-md bg-[#0f766e] text-[12px]">♥</span>
          Care &amp; Monitoring
        </span>
        <span className="ml-auto flex items-center gap-2 text-[11.5px] text-[#5eead4]">
          <i className="h-2 w-2 rounded-full bg-[#34d399] shadow-[0_0_8px_#34d399]" />
          All systems operational
        </span>
      </div>

      <div className="grid h-[552px] grid-cols-[1fr_270px] gap-4 p-5">
        <div className="flex flex-col gap-4">
          {/* uptime */}
          <div className="rounded-xl border border-white/[0.07] bg-[#101c1b] p-5">
            <div className="flex items-end justify-between">
              <div>
                <p className="text-[11px] text-[#6f8884]">Uptime · last 30 days</p>
                <p className="mt-1 text-[38px] font-bold leading-none tracking-tight text-white">
                  99.98<span className="text-[20px] text-[#5eead4]">%</span>
                </p>
              </div>
              <div className="text-right text-[11px] text-[#6f8884]">
                <p>Avg response</p>
                <p className="text-[18px] font-semibold text-white">142 ms</p>
              </div>
            </div>
            <div className="mt-4 flex gap-[3px]">
              {DAYS.map((d, i) => (
                <i key={i} className={`h-9 flex-1 rounded-[3px] ${d === 'ok' ? 'bg-[#34d399]/70' : 'bg-[#f5b94a]/80'}`} />
              ))}
            </div>
            <div className="mt-1.5 flex justify-between text-[10px] text-[#587370]">
              <span>30 days ago</span>
              <span>Today</span>
            </div>
            <Spark data={[150, 142, 148, 139, 145, 140, 138, 144, 141, 136, 142, 140]} w={560} h={54} color="#2dd4bf" gid="sp-rt" className="mt-3" />
          </div>

          {/* tickets */}
          <div className="flex-1 overflow-hidden rounded-xl border border-white/[0.07] bg-[#101c1b]">
            <div className="flex items-center justify-between px-4 py-3 text-[12px]">
              <span className="font-semibold text-white">Support queue</span>
              <span className="text-[10.5px] text-[#6f8884]">SLA remaining</span>
            </div>
            {TICKETS.map(([p, t, sla, ab, c, chip]) => (
              <div key={t} className="flex items-center gap-3 border-t border-white/[0.05] px-4 py-3.5 text-[12px]">
                <i className={`rounded-md px-2 py-0.5 text-[10.5px] font-semibold not-italic ${chip}`}>{p}</i>
                <span className="flex-1 text-white">{t}</span>
                <span className="text-[#6f8884]">{sla}</span>
                <Avatar label={ab} from={c} to={c} size={22} />
              </div>
            ))}
          </div>
        </div>

        {/* right rail */}
        <div className="flex flex-col gap-4">
          <div className="rounded-xl border border-white/[0.07] bg-[#101c1b] p-4">
            <p className="text-[12px] font-semibold text-white">Scheduled maintenance</p>
            <div className="mt-3 space-y-3">
              {WINDOWS.map(([when, what]) => (
                <div key={when} className="flex gap-3 text-[11.5px]">
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#2dd4bf]" />
                  <span className="leading-snug">
                    <span className="block font-medium text-white">{what}</span>
                    <span className="text-[#6f8884]">{when}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-xl border border-white/[0.07] bg-[#101c1b] p-4">
            <p className="text-[12px] font-semibold text-white">On call</p>
            <div className="mt-3 flex items-center gap-3">
              <Avatar label="RK" from="#14b8a6" to="#0f766e" size={34} />
              <span className="leading-tight">
                <span className="block text-[12px] font-medium text-white">Ravi K.</span>
                <span className="text-[10.5px] text-[#6f8884]">Primary · until 18:00</span>
              </span>
            </div>
            <div className="mt-3 flex items-center gap-3">
              <Avatar label="SM" from="#a78bfa" to="#6d4be0" size={34} />
              <span className="leading-tight">
                <span className="block text-[12px] font-medium text-white">Sara M.</span>
                <span className="text-[10.5px] text-[#6f8884]">Secondary</span>
              </span>
            </div>
          </div>
          <div className="mt-auto rounded-xl border border-[#34d399]/20 bg-[#34d399]/[0.06] p-4 text-[11.5px] leading-snug text-[#7ee0c0]">
            Backups verified 38 min ago. Next dependency audit in 3 days.
          </div>
        </div>
      </div>
    </Canvas>
  )
}

export default memo(SupportScreen)
