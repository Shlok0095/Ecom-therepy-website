import { memo } from 'react'

import { Canvas, Spark } from './kit'

const STAGES: [string, string, 'done' | 'live'][] = [
  ['Commit', '2s', 'done'],
  ['Build', '41s', 'done'],
  ['Test', '1m 12s', 'done'],
  ['Scan', '19s', 'done'],
  ['Deploy', 'rolling 6/8', 'live'],
]

const LOG: [string, string, string][] = [
  ['14:02:11', '$ terraform apply -auto-approve', 'text-[#9fb0c8]'],
  ['14:02:19', 'Apply complete! 14 added, 0 changed, 0 destroyed.', 'text-[#5eead4]'],
  ['14:02:31', '$ kubectl set image deploy/api api=registry/api:v2.14.0', 'text-[#9fb0c8]'],
  ['14:02:33', 'deployment.apps/api image updated', 'text-[#c5d3e6]'],
  ['14:02:40', 'Waiting for rollout: 6 of 8 updated replicas are available…', 'text-[#fcd34d]'],
  ['14:02:47', 'health check /healthz  200  38ms', 'text-[#5eead4]'],
  ['14:02:52', 'p95 latency 112ms (baseline 118ms)  OK', 'text-[#5eead4]'],
]

const NODES: [number, number, string][] = [
  [64, 40, 'lb'],
  [30, 110, 'n1'],
  [98, 110, 'n2'],
  [166, 110, 'n3'],
  [64, 172, 'db'],
  [132, 172, 'cache'],
]

const EDGES: [number, number][] = [
  [0, 1],
  [0, 2],
  [0, 3],
  [1, 4],
  [2, 4],
  [2, 5],
  [3, 5],
]

const CPU = [34, 38, 36, 44, 41, 52, 48, 55, 51, 46, 49, 44]
const REQ = [20, 24, 30, 28, 36, 42, 39, 47, 52, 49, 58, 61]

function DevOpsScreen() {
  return (
    <Canvas className="bg-[#0a0f14] text-[#b5c2d4]">
      {/* header */}
      <div className="flex h-12 items-center gap-4 border-b border-white/[0.06] px-5">
        <span className="flex items-center gap-2 text-[13px] font-semibold text-white">
          <span className="grid h-6 w-6 place-items-center rounded-md bg-[#0f766e] text-[11px]">⎈</span>
          Cloud Console
        </span>
        <span className="rounded-md bg-white/[0.06] px-2.5 py-1 text-[11px]">prod · ap-south-1</span>
        <span className="rounded-md bg-white/[0.06] px-2.5 py-1 text-[11px]">cluster: atlas-eks-01</span>
        <span className="ml-auto flex items-center gap-2 text-[11.5px] text-[#5eead4]">
          <i className="h-2 w-2 rounded-full bg-[#34d399] shadow-[0_0_8px_#34d399]" />
          All services healthy
        </span>
      </div>

      <div className="flex h-[552px] flex-col p-5">
        {/* pipeline */}
        <div className="rounded-xl border border-white/[0.07] bg-[#0f161d] p-4">
          <div className="flex items-center justify-between text-[11.5px]">
            <span className="font-medium text-white">Pipeline · api-service · #1842</span>
            <span className="text-[#6f7f95]">main · 3 min ago · a41f9c2</span>
          </div>
          <div className="mt-4 flex items-center">
            {STAGES.map(([name, time, state], i) => (
              <div key={name} className="flex flex-1 items-center last:flex-none">
                <div className="flex items-center gap-2.5">
                  <span
                    className={`grid h-7 w-7 place-items-center rounded-full text-[12px] font-bold ${
                      state === 'done' ? 'bg-[#34d399]/15 text-[#34d399] ring-1 ring-[#34d399]/40' : 'bg-[#f5b94a]/15 text-[#f5b94a] ring-1 ring-[#f5b94a]/50'
                    }`}
                  >
                    {state === 'done' ? '✓' : '●'}
                  </span>
                  <span className="leading-tight">
                    <span className="block text-[12px] font-medium text-white">{name}</span>
                    <span className="text-[10px] text-[#6f7f95]">{time}</span>
                  </span>
                </div>
                {i < STAGES.length - 1 && <i className="mx-3 h-px flex-1 bg-gradient-to-r from-[#34d399]/60 to-[#34d399]/20" />}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-3 grid min-h-0 flex-1 grid-cols-[250px_1fr] gap-3">
          {/* topology + metrics */}
          <div className="flex flex-col gap-3">
            <div className="flex-1 rounded-xl border border-white/[0.07] bg-[#0f161d] p-3.5">
              <p className="text-[11.5px] font-medium text-white">Topology</p>
              <svg viewBox="0 0 196 210" className="mt-1 h-[230px] w-full" aria-hidden>
                {EDGES.map(([a, b]) => (
                  <line key={`${a}-${b}`} x1={NODES[a][0]} y1={NODES[a][1]} x2={NODES[b][0]} y2={NODES[b][1]} stroke="#2dd4bf" strokeOpacity="0.35" strokeWidth="1.2" />
                ))}
                {NODES.map(([x, y, id], i) => (
                  <g key={id}>
                    <circle cx={x} cy={y} r={i === 0 ? 15 : 12} fill="#0a1f22" stroke={i === 0 ? '#5eead4' : '#2dd4bf'} strokeOpacity={i === 0 ? 1 : 0.6} strokeWidth="1.4" />
                    <circle cx={x} cy={y} r="3.5" fill={i === 0 ? '#5eead4' : '#2dd4bf'} />
                  </g>
                ))}
              </svg>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                ['CPU', '44%', CPU, '#2dd4bf', 'dv-cpu'],
                ['Req/s', '1.9k', REQ, '#a18bff', 'dv-req'],
              ].map(([l, v, d, c, g]) => (
                <div key={l as string} className="rounded-xl border border-white/[0.07] bg-[#0f161d] p-3">
                  <p className="text-[10.5px] text-[#6f7f95]">{l as string}</p>
                  <p className="text-[17px] font-semibold text-white">{v as string}</p>
                  <Spark data={d as number[]} w={100} h={34} color={c as string} gid={g as string} className="mt-1" />
                </div>
              ))}
            </div>
          </div>

          {/* rollout log */}
          <div className="flex flex-col rounded-xl border border-white/[0.07] bg-[#080c10] p-4">
            <div className="flex items-center justify-between text-[11.5px]">
              <span className="font-medium text-white">Rollout log</span>
              <span className="rounded-md bg-[#f5b94a]/15 px-2 py-0.5 text-[10.5px] text-[#f5b94a]">rolling update</span>
            </div>
            <div className="mt-3 flex-1 space-y-[9px] font-mono text-[11.5px] leading-snug">
              {LOG.map(([t, line, cls]) => (
                <p key={t} className="flex gap-3">
                  <span className="shrink-0 text-[#4b5a6e]">{t}</span>
                  <span className={cls}>{line}</span>
                </p>
              ))}
              <p className="flex gap-3">
                <span className="shrink-0 text-[#4b5a6e]">14:02:58</span>
                <span className="text-[#c5d3e6]">
                  $ <i className="inline-block h-3.5 w-1.5 translate-y-0.5 bg-[#5eead4] not-italic" />
                </span>
              </p>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2 border-t border-white/[0.06] pt-3 text-[10.5px] text-[#6f7f95]">
              <span>Replicas <b className="ml-1 text-white">8 / 8</b></span>
              <span>Uptime <b className="ml-1 text-white">99.99%</b></span>
              <span>Cost <b className="ml-1 text-white">-18% MoM</b></span>
            </div>
          </div>
        </div>
      </div>
    </Canvas>
  )
}

export default memo(DevOpsScreen)
