'use client'

import { useReducedMotion } from 'motion/react'
import Link from 'next/link'
import type { ButtonHTMLAttributes, CSSProperties, ReactNode } from 'react'

import SpecularButton from '@/components/reactbits/SpecularButton'
import { cn } from '@/lib/cn'

/**
 * The site's one button system, built on React Bits' SpecularButton: a glass button whose edge catches the
 * light, with a highlight that glides toward the cursor. Every variant is the same component with different
 * colours, so height, radius, type, timing, focus ring and press feedback are identical everywhere.
 *
 *  primary   — electric-violet surface, white text
 *  secondary — tinted glass with a soft edge
 *  icon      — square, icon-only (needs an aria-label)
 *  ghost     — a plain text link, for inline actions such as an email address (not a button)
 *
 * `tone` says what the button sits on: 'dark' (default, every page) or 'light' (the lavender home hero).
 * It changes the glass colours and keeps the highlight visible against that background.
 */
type Variant = 'primary' | 'secondary' | 'icon' | 'ghost'
type Size = 'sm' | 'md' | 'lg'
type Tone = 'dark' | 'light'

export interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'color'> {
  variant?: Variant
  size?: Size
  tone?: Tone
  href?: string
  children: ReactNode
}

/** One corner radius for every variant (the site's 12px "tile" radius). */
const RADIUS = 12

type Look = {
  tint: string
  tintOpacity: number
  textColor: string
  /** Colour of the travelling highlight. */
  lineColor: string
  /** Colour of the faint resting hairline. */
  baseColor: string
  intensity: number
  /** Optional surface gradient (overrides the flat tint). */
  background?: string
  shadow: string
  /** Keyboard-focus ring colour; must contrast with whatever the button sits on. */
  focus: string
}

const primary = (focus: string): Look => ({
  tint: '#7658e8',
  tintOpacity: 1,
  textColor: '#ffffff',
  lineColor: '#ffffff',
  baseColor: '#d6ccff',
  intensity: 0.95,
  background: 'linear-gradient(180deg, #8369ef 0%, #6f50e2 100%)',
  shadow: '0 12px 24px -14px rgba(76, 52, 190, 0.8), 0 2px 6px -2px rgba(76, 52, 190, 0.35)',
  focus,
})

const LOOKS: Record<Exclude<Variant, 'ghost'>, Record<Tone, Look>> = {
  primary: { dark: primary('#a18bff'), light: primary('#5b3fd0') },
  secondary: {
    dark: {
      tint: '#ffffff',
      tintOpacity: 0.06,
      textColor: '#f5f5fa',
      lineColor: '#ffffff',
      baseColor: '#8b90a8',
      intensity: 0.9,
      shadow: '0 10px 24px -14px rgba(0, 0, 0, 0.6)',
      focus: '#a18bff',
    },
    light: {
      tint: '#7658e8',
      tintOpacity: 0.1,
      textColor: '#3d2b94',
      lineColor: '#6a4be0',
      baseColor: '#7658e8',
      intensity: 1,
      shadow: '0 10px 24px -16px rgba(76, 52, 190, 0.4)',
      focus: '#5b3fd0',
    },
  },
  icon: {
    dark: {
      tint: '#ffffff',
      tintOpacity: 0.05,
      textColor: '#c5cad6',
      lineColor: '#ffffff',
      baseColor: '#8b90a8',
      intensity: 0.9,
      shadow: '0 8px 18px -12px rgba(0, 0, 0, 0.6)',
      focus: '#a18bff',
    },
    light: {
      tint: '#7658e8',
      tintOpacity: 0.1,
      textColor: '#4a3aa0',
      lineColor: '#6a4be0',
      baseColor: '#7658e8',
      intensity: 1,
      shadow: '0 8px 18px -14px rgba(76, 52, 190, 0.4)',
      focus: '#5b3fd0',
    },
  },
}

const GHOST =
  'inline-flex items-center gap-2 rounded-md py-1 text-[0.9375rem] font-medium text-violet-soft underline-offset-[6px] transition-colors duration-200 hover:text-fg hover:underline motion-reduce:transition-none'

/** Anything that must be a plain anchor (not client-side routed). */
function isPlainAnchor(href: string) {
  return /^(mailto:|tel:|https?:\/\/)/.test(href) || href.endsWith('.html')
}

function isExternal(href: string) {
  return /^https?:\/\//.test(href)
}

/** A link target: `<a>` for plain/external URLs, a router `Link` for internal ones. External opens safely. */
function linkProps(href: string) {
  const external = isExternal(href) ? { target: '_blank', rel: 'noopener noreferrer' } : {}
  return { as: isPlainAnchor(href) ? ('a' as const) : Link, href, ...external }
}

export function Button({
  variant = 'primary',
  size = 'md',
  tone = 'dark',
  href,
  className,
  children,
  ...props
}: ButtonProps) {
  const reduceMotion = useReducedMotion()

  if (variant === 'ghost') {
    if (!href) {
      return (
        <button type="button" className={cn(GHOST, className)} {...props}>
          {children}
        </button>
      )
    }
    const { as: Root, ...anchor } = linkProps(href)
    // Forward the remaining props (id, aria-*, onClick, ...) so a ghost link behaves like every other variant.
    return (
      <Root className={cn(GHOST, className)} {...(props as Record<string, unknown>)} {...anchor}>
        {children}
      </Root>
    )
  }

  const look = LOOKS[variant][tone]

  return (
    <SpecularButton
      {...(href ? linkProps(href) : {})}
      size={variant === 'icon' ? 'icon' : size}
      radius={RADIUS}
      tint={look.tint}
      tintOpacity={look.tintOpacity}
      textColor={look.textColor}
      lineColor={look.lineColor}
      baseColor={look.baseColor}
      intensity={look.intensity}
      idleIntensity={0.4}
      // Reduced motion: the highlight rests at its idle position instead of gliding after the pointer, and the
      // press-scale is dropped. Nothing about using the button depends on the highlight.
      followMouse={!reduceMotion}
      className={cn('specular-btn motion-reduce:transition-none motion-reduce:active:scale-100', className)}
      style={
        {
          background: look.background,
          boxShadow: look.shadow,
          '--sb-focus': look.focus,
        } as CSSProperties
      }
      {...props}
    >
      {children}
    </SpecularButton>
  )
}

type IconButtonProps = Omit<ButtonProps, 'variant' | 'size' | 'children'> & {
  /** Required: an icon-only control has no visible text. */
  label: string
  children: ReactNode
}

/** Square icon-only button (e.g. social links): the same component and look, `variant="icon"`. */
export function IconButton({ label, children, ...props }: IconButtonProps) {
  return (
    <Button variant="icon" aria-label={label} {...props}>
      {children}
    </Button>
  )
}

export default Button
