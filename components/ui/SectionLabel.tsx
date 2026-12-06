import type { ReactNode } from 'react'

import { cn } from '@/lib/cn'

/** Small uppercase eyebrow above a heading. */
export default function SectionLabel({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.16em] text-violet-soft',
        className
      )}
    >
      <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-violet-soft" />
      {children}
    </span>
  )
}
