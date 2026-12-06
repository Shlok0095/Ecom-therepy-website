'use client'

import AnimatedContent, { type AnimatedContentProps } from '@/components/reactbits/AnimatedContent'

/**
 * The site's standard scroll reveal: a short rise + fade, once, when ~15% is in view.
 * Pass `stagger` to animate direct children in sequence (grids, lists).
 */
export default function Reveal({
  distance = 36,
  duration = 0.85,
  threshold = 0.15,
  ease = 'power3.out',
  ...props
}: AnimatedContentProps) {
  return <AnimatedContent distance={distance} duration={duration} threshold={threshold} ease={ease} {...props} />
}
