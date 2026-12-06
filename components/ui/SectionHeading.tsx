'use client'

import type { ReactNode } from 'react'

import { cn } from '@/lib/cn'

import Reveal from './Reveal'
import SectionLabel from './SectionLabel'

type SectionHeadingProps = {
  label?: string
  title: string
  /** One short supporting sentence under the heading. */
  children?: ReactNode
  align?: 'left' | 'center'
  /** Semantic tag. */
  as?: 'h1' | 'h2' | 'h3'
  /** Visual size when it should differ from the tag. */
  size?: 'h1' | 'h2' | 'h3'
  className?: string
}

const sizeClass = { h1: 'text-fluid-h1', h2: 'text-fluid-h2', h3: 'text-fluid-h3' } as const

/** Eyebrow, heading and an optional one-line lead — one consistent rise-and-fade reveal. */
export default function SectionHeading({
  label,
  title,
  children,
  align = 'left',
  as = 'h2',
  size,
  className,
}: SectionHeadingProps) {
  const Tag = as
  return (
    <Reveal distance={18} duration={0.7} className={cn('max-w-2xl', align === 'center' && 'mx-auto text-center', className)}>
      {label && <SectionLabel>{label}</SectionLabel>}
      <Tag className={cn(label && 'mt-4', sizeClass[size ?? as], 'text-balance text-fg')}>{title}</Tag>
      {children && <p className="mt-4 text-pretty text-fluid-lead text-fg-muted">{children}</p>}
    </Reveal>
  )
}
