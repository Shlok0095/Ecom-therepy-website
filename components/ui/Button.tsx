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
 *  primary   — black surface, white text
 *  secondary — white surface, black text, light-grey edge
 *  icon      — square, icon-only (needs an aria-label)
 *  ghost     — a plain text link, for inline actions such as an email address (not a button)
 *
 * `tone` says what the button sits on: 'dark' (default, every page) or 'light'. The whole site is now white, so
 * both tones share one look; the prop stays so existing call sites need no change.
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

/** Keyboard-focus ring (the theme's --focus-ring: black, which contrasts with the white page). */
const FOCUS = '#000000'

/* The edge highlight is drawn over the fill: a white line catches the light on the black primary fill, a mid grey one on the white secondary fill. */
const primary: Look = {
  tint: '#000000',
  tintOpacity: 1,
  textColor: '#ffffff',
  lineColor: '#ffffff',
  baseColor: '#555555',
  intensity: 0.9,
  shadow: '0 1px 2px rgba(0, 0, 0, 0.16), 0 12px 22px -14px rgba(0, 0, 0, 0.5)',
  focus: FOCUS,
}

const secondary: Look = {
  tint: '#ffffff',
  tintOpacity: 1,
  textColor: '#000000',
  lineColor: '#6b6b6b',
  baseColor: '#c5c5c5',
  intensity: 0.9,
  shadow: '0 1px 2px rgba(0, 0, 0, 0.05), 0 10px 22px -16px rgba(0, 0, 0, 0.25)',
  focus: FOCUS,
}

const icon: Look = {
  tint: '#ffffff',
  tintOpacity: 1,
  textColor: '#333333',
  lineColor: '#6b6b6b',
  baseColor: '#c5c5c5',
  intensity: 0.9,
  shadow: '0 1px 2px rgba(0, 0, 0, 0.05), 0 8px 18px -14px rgba(0, 0, 0, 0.25)',
  focus: FOCUS,
}

const LOOKS: Record<Exclude<Variant, 'ghost'>, Record<Tone, Look>> = {
  primary: { dark: primary, light: primary },
  secondary: { dark: secondary, light: secondary },
  icon: { dark: icon, light: icon },
}

/* Hover surface: black → #333333, white → #f5f5f5 (the fill fades with the same easing the press-scale uses). */
const HOVER: Record<Exclude<Variant, 'ghost'>, string> = {
  primary: 'hover:bg-[#333333]',
  secondary: 'hover:bg-[#f5f5f5]',
  icon: 'hover:bg-[#f5f5f5]',
}
const FILL_FADE = '[transition-property:transform,background-color]'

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
      className={cn('specular-btn motion-reduce:transition-none motion-reduce:active:scale-100', FILL_FADE, HOVER[variant], className)}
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
