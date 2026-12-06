import { Link } from 'react-router-dom'

type Props = {
  children: React.ReactNode
  to?: string
  href?: string
  onClick?: () => void
  className?: string
  variant?: 'primary' | 'ghost'
}

/** Editorial CTA: crisp border + subtle shimmer (Hashgraph-adjacent, monochrome). */
export function StoryButton({ children, to, href, onClick, className = '', variant = 'primary' }: Props) {
  const base =
    'group relative inline-flex h-12 min-w-[10rem] items-center justify-center overflow-hidden px-8 text-[11px] font-bold uppercase tracking-[0.2em] transition-colors md:min-w-[12rem] md:text-xs'
  const styles =
    variant === 'primary'
      ? 'border border-[#a8b8cf]/80 text-[#e8eef6] hover:text-white'
      : 'border border-white/15 text-neutral-400 hover:border-white/30 hover:text-white'

  const inner = (
    <>
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 md:opacity-100"
      >
        <span className="story-btn-shimmer-inner absolute inset-0" />
      </span>
      <span className="relative z-[1] flex w-full items-center justify-center gap-2">{children}</span>
    </>
  )

  if (to) {
    return (
      <Link to={to} data-cursor="pointer" className={`${base} ${styles} ${className}`}>
        {inner}
      </Link>
    )
  }
  if (href) {
    return (
      <a href={href} data-cursor="pointer" className={`${base} ${styles} ${className}`}>
        {inner}
      </a>
    )
  }
  return (
    <button type="button" data-cursor="pointer" onClick={onClick} className={`${base} ${styles} ${className}`}>
      {inner}
    </button>
  )
}
