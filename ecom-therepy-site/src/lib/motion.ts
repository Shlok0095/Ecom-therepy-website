import type { Transition, Variants } from 'framer-motion'

export const springSnappy: Transition = { type: 'spring', stiffness: 440, damping: 30, mass: 0.85 }
export const springBouncy: Transition = { type: 'spring', stiffness: 320, damping: 22 }
export const springSoft: Transition = { type: 'spring', stiffness: 200, damping: 28 }

/** Full route shell: blur + scale + slide — toned down when `reduce` is true */
export function pageShellVariants(reduce: boolean): Variants {
  if (reduce) {
    return {
      initial: { opacity: 0 },
      animate: { opacity: 1, transition: { duration: 0.2 } },
      exit: { opacity: 0, transition: { duration: 0.15 } },
    }
  }
  return {
    initial: { opacity: 0, y: 28, scale: 0.96, filter: 'blur(12px)' },
    animate: {
      opacity: 1,
      y: 0,
      scale: 1,
      filter: 'blur(0px)',
      transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
    },
    exit: {
      opacity: 0,
      y: -18,
      scale: 1.02,
      filter: 'blur(10px)',
      transition: { duration: 0.38, ease: [0.7, 0, 0.84, 0] },
    },
  }
}

/** Carousel / testimonial slide */
export function slideVariants(reduce: boolean): Variants {
  if (reduce) {
    return {
      enter: { opacity: 0 },
      center: { opacity: 1, transition: { duration: 0.2 } },
      exit: { opacity: 0, transition: { duration: 0.15 } },
    }
  }
  return {
    enter: (dir: number) => ({
      x: dir > 0 ? '80%' : '-80%',
      opacity: 0,
      scale: 0.88,
      filter: 'blur(14px)',
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1,
      filter: 'blur(0px)',
      transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
    },
    exit: (dir: number) => ({
      zIndex: 0,
      x: dir < 0 ? '80%' : '-80%',
      opacity: 0,
      scale: 0.9,
      filter: 'blur(12px)',
      transition: { duration: 0.42, ease: [0.7, 0, 0.84, 0] },
    }),
  }
}

export const staggerContainer: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08, delayChildren: 0.06 },
  },
}

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
}
