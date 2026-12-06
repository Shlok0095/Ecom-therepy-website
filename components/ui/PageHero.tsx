'use client'

import type { ReactNode } from 'react'

import { cn } from '@/lib/cn'

import Container from './Container'
import PageBackdrop from './PageBackdrop'
import Reveal from './Reveal'
import SectionLabel from './SectionLabel'

type PageHeroProps = {
  label: string
  title: string
  /** One short sentence. */
  description?: string
  /** Buttons, tags, etc. rendered under the description. */
  children?: ReactNode
  className?: string
}

/** Interior-page header: a dark aurora, a heading and one line of copy. */
export default function PageHero({ label, title, description, children, className }: PageHeroProps) {
  return (
    <section className={cn('relative isolate overflow-hidden border-b border-line pb-16 pt-36 md:pb-20 md:pt-44', className)}>
      <PageBackdrop />
      <Container>
        <Reveal trigger="mount" distance={18} duration={0.7} className="max-w-3xl">
          <SectionLabel>{label}</SectionLabel>
          <h1 className="mt-4 text-balance text-fluid-h1 text-fg">{title}</h1>
          {description && <p className="mt-5 max-w-xl text-pretty text-fluid-lead text-fg-muted">{description}</p>}
        </Reveal>
        {children && (
          <Reveal trigger="mount" delay={0.2} distance={14} className="mt-8">
            {children}
          </Reveal>
        )}
      </Container>
    </section>
  )
}
