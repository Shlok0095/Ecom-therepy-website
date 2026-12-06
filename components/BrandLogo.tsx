import Link from 'next/link'

import { cn } from '@/lib/cn'

type BrandLogoProps = {
  size?: 'header' | 'footer'
  link?: boolean
}

/** Typographic wordmark: "Ecom" in white, "Therapy" in soft grey. */
export default function BrandLogo({ size = 'header', link = true }: BrandLogoProps) {
  const sizeClass = size === 'header' ? 'text-xl leading-none' : 'text-2xl leading-none'

  const mark = (
    <span className={cn('inline-flex select-none items-baseline gap-[0.22em] font-semibold tracking-tight', sizeClass)}>
      <span className="text-fg">Ecom</span>
      <span className="text-fg-muted">Therapy</span>
    </span>
  )

  if (!link) return <div className="flex shrink-0 flex-col">{mark}</div>

  return (
    <Link href="/" className="inline-flex shrink-0 flex-col items-start" aria-label="Ecom Therapy — home">
      {mark}
    </Link>
  )
}
