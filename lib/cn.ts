import { clsx, type ClassValue } from 'clsx'
import { extendTailwindMerge } from 'tailwind-merge'

/**
 * tailwind-merge needs to know our custom `text-fluid-*` font sizes (see tailwind.config.ts);
 * otherwise it treats them as text colours and silently drops them when a colour class follows.
 */
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      'font-size': [{ text: ['fluid-hero', 'fluid-h1', 'fluid-h2', 'fluid-h3', 'fluid-lead'] }],
    },
  },
})

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
