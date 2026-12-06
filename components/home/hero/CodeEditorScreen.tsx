import type { ReactNode } from 'react'

/**
 * A believable code-editor window drawn in HTML/CSS (no screenshot): title bar, activity bar, file
 * explorer, tabs, syntax-highlighted source, minimap, terminal and status bar. Sized to fill the
 * laptop's screen; all type is in stage px and scales with the rest of the hero visual.
 */

const C = {
  kw: '#bb9af7',
  fn: '#7aa2f7',
  str: '#9ece6a',
  typ: '#2ac3de',
  id: '#c0caf5',
  num: '#ff9e64',
  cmt: '#565f89',
  pun: '#89ddff',
  tag: '#f7768e',
} as const

type Tok = [keyof typeof C, string]

const CODE: Tok[][] = [
  [['kw', 'import'], ['pun', ' { '], ['id', 'useEffect, useState'], ['pun', ' } '], ['kw', 'from'], ['str', " 'react'"]],
  [['kw', 'import'], ['pun', ' { '], ['id', 'fetchOrders'], ['pun', ' } '], ['kw', 'from'], ['str', " './lib/api'"]],
  [['kw', 'import'], ['id', ' Dashboard '], ['kw', 'from'], ['str', " './components/Dashboard'"]],
  [],
  [['kw', 'export default function'], ['fn', ' App'], ['pun', '() {']],
  [['kw', '  const'], ['pun', ' ['], ['id', 'orders, setOrders'], ['pun', '] = '], ['fn', 'useState'], ['pun', '<'], ['typ', 'Order'], ['pun', '[]>([])']],
  [],
  [['fn', '  useEffect'], ['pun', '(() => {']],
  [['id', '    '], ['fn', 'fetchOrders'], ['pun', '().'], ['fn', 'then'], ['pun', '('], ['id', 'setOrders'], ['pun', ')']],
  [['pun', '  }, [])']],
  [],
  [['kw', '  return'], ['pun', ' (']],
  [['pun', '    <'], ['tag', 'Dashboard'], ['id', ' orders'], ['pun', '={'], ['id', 'orders'], ['pun', '} />']],
  [['pun', '  )']],
  [['pun', '}']],
]

const TREE: { name: string; depth: number; kind: 'dir-open' | 'dir' | 'tsx' | 'ts' | 'docker' | 'json'; active?: boolean }[] = [
  { name: 'src', depth: 0, kind: 'dir-open' },
  { name: 'components', depth: 1, kind: 'dir-open' },
  { name: 'Dashboard.tsx', depth: 2, kind: 'tsx' },
  { name: 'Header.tsx', depth: 2, kind: 'tsx' },
  { name: 'hooks', depth: 1, kind: 'dir' },
  { name: 'lib', depth: 1, kind: 'dir-open' },
  { name: 'api.ts', depth: 2, kind: 'ts' },
  { name: 'auth.ts', depth: 2, kind: 'ts' },
  { name: 'App.tsx', depth: 1, kind: 'tsx', active: true },
  { name: 'main.tsx', depth: 1, kind: 'tsx' },
  { name: 'Dockerfile', depth: 0, kind: 'docker' },
  { name: 'package.json', depth: 0, kind: 'json' },
]

const FILE_COLOR = { tsx: '#2ac3de', ts: '#7aa2f7', docker: '#2496ed', json: '#e0af68' } as const

function Chevron({ open }: { open: boolean }) {
  return (
    <svg viewBox="0 0 8 8" width="6" height="6" aria-hidden className={open ? 'rotate-90' : ''}>
      <path d="M2.5 1.2 5.6 4 2.5 6.8" fill="none" stroke="#7a82a8" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function ActivityIcon({ children, active }: { children: ReactNode; active?: boolean }) {
  return (
    <span
      className={`relative flex h-[20px] w-full items-center justify-center ${active ? 'text-[#c0caf5]' : 'text-[#565f89]'}`}
    >
      {active && <span className="absolute inset-y-[3px] left-0 w-[1.5px] bg-[#7aa2f7]" />}
      <svg viewBox="0 0 16 16" width="10" height="10" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        {children}
      </svg>
    </span>
  )
}

export default function CodeEditorScreen() {
  return (
    <div className="absolute inset-0 flex select-none flex-col overflow-hidden bg-[#1a1b2e] font-mono text-[7.5px] leading-[11px] text-[#c0caf5]">
      {/* Title bar */}
      <div className="flex h-[17px] shrink-0 items-center gap-[4px] bg-[#16172a] px-[7px]">
        <span className="h-[5px] w-[5px] rounded-full bg-[#f7768e]" />
        <span className="h-[5px] w-[5px] rounded-full bg-[#e0af68]" />
        <span className="h-[5px] w-[5px] rounded-full bg-[#9ece6a]" />
        <span className="mx-auto rounded-[3px] bg-[#1f2038] px-[18px] py-[1.5px] text-[6.5px] text-[#7a82a8]">
          ecom-platform — App.tsx
        </span>
        <span className="w-[25px]" />
      </div>

      <div className="flex min-h-0 flex-1">
        {/* Activity bar */}
        <div className="flex w-[22px] shrink-0 flex-col items-center gap-[4px] bg-[#16172a] pt-[5px]">
          <ActivityIcon active>
            <path d="M3 2.5h6l3 3v8H3z M9 2.5v3h3" />
          </ActivityIcon>
          <ActivityIcon>
            <circle cx="7" cy="7" r="3.8" />
            <path d="m10 10 3.2 3.2" />
          </ActivityIcon>
          <ActivityIcon>
            <circle cx="4.5" cy="3.5" r="1.4" />
            <circle cx="4.5" cy="12.5" r="1.4" />
            <circle cx="11.5" cy="6.5" r="1.4" />
            <path d="M4.5 5v6M11.5 8c0 2-3 1.5-7 3.5" />
          </ActivityIcon>
          <ActivityIcon>
            <path d="m5 3 8 5-8 5z" />
          </ActivityIcon>
          <ActivityIcon>
            <rect x="2.5" y="2.5" width="4.5" height="4.5" rx=".8" />
            <rect x="9" y="2.5" width="4.5" height="4.5" rx=".8" />
            <rect x="2.5" y="9" width="4.5" height="4.5" rx=".8" />
          </ActivityIcon>
        </div>

        {/* Explorer */}
        <div className="w-[100px] shrink-0 bg-[#181a2d] pt-[5px]">
          <p className="px-[7px] pb-[3px] text-[6px] tracking-[0.14em] text-[#7a82a8]">EXPLORER</p>
          <p className="flex items-center gap-[3px] px-[5px] pb-[1px] text-[6.5px] font-semibold tracking-[0.04em] text-[#a9b1d6]">
            <Chevron open /> ECOM-PLATFORM
          </p>
          <ul>
            {TREE.map((row) => (
              <li
                key={row.name}
                className={`flex items-center gap-[3px] py-[0.5px] pr-[4px] ${row.active ? 'bg-[#272a45] text-[#e6e9ff]' : 'text-[#9aa5ce]'}`}
                style={{ paddingLeft: 7 + row.depth * 7 }}
              >
                {row.kind === 'dir' || row.kind === 'dir-open' ? (
                  <Chevron open={row.kind === 'dir-open'} />
                ) : (
                  <span className="h-[4px] w-[4px] shrink-0 rounded-[1px]" style={{ background: FILE_COLOR[row.kind] }} />
                )}
                <span className="truncate">{row.name}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Editor column */}
        <div className="flex min-w-0 flex-1 flex-col">
          {/* Tabs */}
          <div className="flex h-[16px] shrink-0 items-end bg-[#16172a] text-[6.5px]">
            <span className="flex h-full items-center gap-[3px] border-t border-[#7aa2f7] bg-[#1a1b2e] px-[7px] text-[#c0caf5]">
              <span className="h-[4px] w-[4px] rounded-[1px] bg-[#2ac3de]" /> App.tsx <span className="text-[#565f89]">×</span>
            </span>
            <span className="flex h-full items-center gap-[3px] px-[7px] text-[#565f89]">
              <span className="h-[4px] w-[4px] rounded-[1px] bg-[#7aa2f7]" /> api.ts
            </span>
          </div>

          <div className="relative flex min-h-0 flex-1">
            {/* Gutter + code */}
            <div className="flex min-w-0 flex-1 pt-[4px]">
              <div className="w-[20px] shrink-0 pr-[6px] text-right text-[#3b4261]" aria-hidden>
                {CODE.map((_, i) => (
                  <div key={i} className={i === 8 ? 'text-[#7a82a8]' : ''}>
                    {i + 1}
                  </div>
                ))}
              </div>
              <pre className="min-w-0 flex-1 overflow-hidden font-mono">
                {CODE.map((line, i) => (
                  <div key={i} className={`whitespace-pre ${i === 8 ? 'bg-[#22243d]' : ''}`}>
                    {line.map(([cls, text], j) => (
                      <span key={j} style={{ color: C[cls] }}>
                        {text}
                      </span>
                    ))}
                    {i === 8 && <span className="hero-caret ml-[0.5px] inline-block h-[8px] w-[1px] translate-y-[1px] bg-[#c0caf5]" />}
                    {line.length === 0 && '​'}
                  </div>
                ))}
              </pre>
            </div>

            {/* Minimap */}
            <div className="hidden w-[30px] shrink-0 flex-col gap-[2px] bg-[#181a2d] px-[4px] pt-[5px] sm:flex" aria-hidden>
              {[18, 22, 20, 0, 24, 26, 0, 14, 20, 10, 0, 12, 22, 8, 4].map((w, i) => (
                <span
                  key={i}
                  className="h-[1.6px] rounded-full"
                  style={{ width: w, background: w ? ['#bb9af7', '#7aa2f7', '#9ece6a', '#565f89'][i % 4] : 'transparent', opacity: 0.55 }}
                />
              ))}
            </div>
          </div>

          {/* Terminal */}
          <div className="h-[46px] shrink-0 border-t border-[#262944] bg-[#16172a] px-[7px] pt-[3px] text-[6.5px] leading-[9px]">
            <div className="mb-[2px] flex gap-[8px] text-[6px] tracking-[0.1em] text-[#565f89]">
              <span>PROBLEMS</span>
              <span>OUTPUT</span>
              <span className="border-b border-[#7aa2f7] text-[#c0caf5]">TERMINAL</span>
            </div>
            <p className="text-[#7a82a8]">
              <span className="text-[#9ece6a]">➜</span> ecom-platform <span className="text-[#c0caf5]">npm run build</span>
            </p>
            <p className="text-[#9ece6a]">✓ Compiled successfully in 412ms</p>
            <p className="text-[#7a82a8]">✓ Generating static pages (31/31)</p>
          </div>
        </div>
      </div>

      {/* Status bar */}
      <div className="flex h-[13px] shrink-0 items-center gap-[10px] bg-gradient-to-r from-[#3d59a1] to-[#6a4fc4] px-[7px] text-[6px] text-white/90">
        <span>⎇ main</span>
        <span>✓ 0 &nbsp;⚠ 0</span>
        <span className="ml-auto">Ln 9, Col 33</span>
        <span>TypeScript React</span>
        <span>UTF-8</span>
      </div>
    </div>
  )
}
