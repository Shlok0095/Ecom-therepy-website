import type { ComponentPropsWithoutRef } from 'react'

import { cn } from '@/lib/cn'

import Container from './Container'

type Tone = 'base' | 'deep'

const tones: Record<Tone, string> = {
  base: 'bg-graphite',
  deep: 'bg-midnight',
}

type SectionProps = ComponentPropsWithoutRef<'section'> & {
  /** Surface colour. Alternate `base` (graphite) and `deep` (midnight) down a page. */
  tone?: Tone
  /** Hairline between this section and the one above. */
  divider?: boolean
  containerClassName?: string
}

/** Standard page section: one surface colour, one vertical rhythm, one content width. */
export default function Section({
  tone = 'base',
  divider,
  className,
  containerClassName,
  children,
  ...props
}: SectionProps) {
  return (
    <section
      className={cn('relative py-20 md:py-24', tones[tone], divider && 'border-t border-line', className)}
      {...props}
    >
      <Container className={containerClassName}>{children}</Container>
    </section>
  )
}
