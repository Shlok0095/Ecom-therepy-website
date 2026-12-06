'use client'

import { ChevronDown } from 'lucide-react'
import { useId, useState } from 'react'

import { cn } from '@/lib/cn'

export type FaqEntry = { q: string; a: string }

/**
 * Frequently asked questions as an accessible accordion. Each question is a real button (keyboard and
 * screen-reader operable, with aria-expanded / aria-controls); the answers stay in the page for search engines. One
 * item is open at a time, the first by default.
 */
export default function FaqAccordion({ items, className }: { items: FaqEntry[]; className?: string }) {
  const [open, setOpen] = useState<number | null>(0)
  const baseId = useId()

  return (
    <ul className={cn('divide-y divide-line overflow-hidden rounded-2xl border border-line bg-charcoal/70', className)}>
      {items.map((f, i) => {
        const isOpen = open === i
        const panelId = `${baseId}-panel-${i}`
        const buttonId = `${baseId}-button-${i}`
        return (
          <li key={f.q} data-testid="faq-item">
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-6 px-5 py-4 text-left text-[0.95rem] font-medium text-fg transition-colors duration-200 hover:bg-slate/60 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-violet-soft sm:px-6 sm:py-5"
              >
                {f.q}
                <ChevronDown
                  className={cn(
                    'h-4 w-4 shrink-0 text-violet-soft transition-transform duration-300 motion-reduce:transition-none',
                    isOpen && 'rotate-180'
                  )}
                  aria-hidden
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={cn(
                'grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none',
                isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
              )}
            >
              <div className="overflow-hidden">
                <p className="px-5 pb-5 text-sm leading-relaxed text-fg-muted sm:px-6 sm:pb-6">{f.a}</p>
              </div>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
