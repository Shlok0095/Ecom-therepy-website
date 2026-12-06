import type { ComponentPropsWithoutRef, ElementType } from 'react'

import { cn } from '@/lib/cn'

/** Surface elevation: raised = the default card, featured = a step higher, inset = recessed into the page. */
type Tone = 'raised' | 'featured' | 'inset'

const tones: Record<Tone, string> = {
  raised: 'border-line bg-charcoal shadow-card',
  featured: 'border-line-strong bg-gradient-to-b from-slate to-charcoal shadow-lift',
  inset: 'border-line bg-midnight/70',
}

type CardProps<T extends ElementType> = {
  as?: T
  tone?: Tone
  /** Adds the hover lift + border tint for cards that link somewhere. */
  interactive?: boolean
} & Omit<ComponentPropsWithoutRef<T>, 'as'>

/** The site's one card: a dark surface with a hairline border and 16px radius. Elevation comes from the `tone` prop. */
export default function Card<T extends ElementType = 'div'>({
  as,
  tone = 'raised',
  interactive,
  className,
  ...props
}: CardProps<T>) {
  const Tag = (as ?? 'div') as ElementType
  return (
    <Tag
      className={cn(
        'rounded-2xl border',
        tones[tone],
        interactive &&
          'transition-[transform,box-shadow,border-color,background-color] duration-300 ease-out hover:-translate-y-1 hover:border-violet-soft/35 hover:bg-slate hover:shadow-lift motion-reduce:transition-none motion-reduce:hover:translate-y-0',
        className
      )}
      {...props}
    />
  )
}

/** Square icon tile used on cards and lists. */
export function IconTile({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        'flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet/15 text-violet-soft ring-1 ring-inset ring-violet/25 [&_svg]:h-5 [&_svg]:w-5',
        className
      )}
    >
      {children}
    </span>
  )
}
