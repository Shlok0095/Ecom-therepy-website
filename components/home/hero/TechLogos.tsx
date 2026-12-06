import { FaAws } from 'react-icons/fa'
import { SiDocker, SiGithub, SiNodedotjs, SiReact } from 'react-icons/si'

import type { TechKey } from './orbitConfig'

/**
 * Official brand marks, drawn from the Simple Icons / Font Awesome brand sets that ship with
 * `react-icons` (already a dependency). Colours are each brand's own.
 */

// Simple Icons' Python mark is one compound path; the official logo is two-tone (blue + yellow snake),
// so it is split into its two snakes — each keeps its eye as a hole — and filled separately.
const PYTHON_BLUE =
  'M14.25 0.18l.9.2.73.26.59.3.45.32.34.34.25.34.16.33.1.3.04.26.02.2-.01.13V8.5l-.05.63-.13.55-.21.46-.26.38-.3.31-.33.25-.35.19-.35.14-.33.1-.3.07-.26.04-.21.02H8.77l-.69.05-.59.14-.5.22-.41.27-.33.32-.27.35-.2.36-.15.37-.1.35-.07.32-.04.27-.02.21v3.06H3.17l-.21-.03-.28-.07-.32-.12-.35-.18-.36-.26-.36-.36-.35-.46-.32-.59-.28-.73-.21-.88-.14-1.05-.05-1.23.06-1.22.16-1.04.24-.87.32-.71.36-.57.4-.44.42-.33.42-.24.4-.16.36-.1.32-.05.24-.01h.16l.06.01h8.16v-.83H6.18l-.01-2.75-.02-.37.05-.34.11-.31.17-.28.25-.26.31-.23.38-.2.44-.18.51-.15.58-.12.64-.1.71-.06.77-.04.84-.02 1.27.05zM7.95 2.16l-.23.33-.08.41.08.41.23.34.33.22.41.09.41-.09.33-.22.23-.34.08-.41-.08-.41-.23-.33-.33-.22-.41-.09-.41.09z'
const PYTHON_YELLOW =
  'M21.04 6.11l.28.06.32.12.35.18.36.27.36.35.35.47.32.59.28.73.21.88.14 1.04.05 1.23-.06 1.23-.16 1.04-.24.86-.32.71-.36.57-.4.45-.42.33-.42.24-.4.16-.36.09-.32.05-.24.02-.16-.01h-8.22v.82h5.84l.01 2.76.02.36-.05.34-.11.31-.17.29-.25.25-.31.24-.38.2-.44.17-.51.15-.58.13-.64.09-.71.07-.77.04-.84.01-1.27-.04-1.07-.14-.9-.2-.73-.25-.59-.3-.45-.33-.34-.34-.25-.34-.16-.33-.1-.3-.04-.25-.02-.2.01-.13v-5.34l.05-.64.13-.54.21-.46.26-.38.3-.32.33-.24.35-.2.35-.14.33-.1.3-.06.26-.04.21-.02.13-.01h5.84l.69-.05.59-.14.5-.21.41-.28.33-.32.27-.35.2-.36.15-.36.1-.35.07-.32.04-.28.02-.21V6.07h2.09l.14.01zM14.57 20.36l-.23.33-.08.41.08.41.23.33.33.23.41.08.41-.08.33-.23.23-.33.08-.41-.08-.41-.23-.33-.33-.23-.41-.08-.41.08z'

export function PythonMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} role="img" aria-label="Python">
      <path d={PYTHON_BLUE} fill="#3776AB" />
      <path d={PYTHON_YELLOW} fill="#FFD43B" />
    </svg>
  )
}

/** Cloud infrastructure: a cloud with a node network — drawn in the hero's periwinkle palette. */
function CloudMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} role="img" aria-label="Cloud infrastructure">
      <defs>
        <linearGradient id="hero-cloud-fill" x1="8" y1="8" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#8fb4ff" />
          <stop offset="1" stopColor="#6b6fe6" />
        </linearGradient>
      </defs>
      <path
        d="M35.5 36H15a9 9 0 1 1 1.7-17.84A10.5 10.5 0 0 1 37.2 21.5 7.3 7.3 0 0 1 35.5 36Z"
        fill="url(#hero-cloud-fill)"
      />
      <path
        d="M24 24v5m0 0-5 3.5M24 29l5 3.5"
        stroke="#fff"
        strokeWidth="1.6"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="24" cy="23" r="2.4" fill="#fff" />
      <circle cx="18.6" cy="33" r="2" fill="#fff" />
      <circle cx="29.4" cy="33" r="2" fill="#fff" />
    </svg>
  )
}

export function TechLogo({ tech, className }: { tech: TechKey; className?: string }) {
  switch (tech) {
    case 'python':
      return <PythonMark className={className} />
    case 'react':
      return <SiReact className={className} style={{ color: '#149ECA' }} aria-label="React" />
    case 'aws':
      // Official colouring: dark "aws" wordmark over the orange smile (see the gradient in <TechLogoDefs />).
      return <FaAws className={className} style={{ fill: 'url(#hero-aws-fill)' }} aria-label="AWS" />
    case 'docker':
      return <SiDocker className={className} style={{ color: '#2496ED' }} aria-label="Docker" />
    case 'node':
      return <SiNodedotjs className={className} style={{ color: '#5FA04E' }} aria-label="Node.js" />
    case 'github':
      return <SiGithub className={className} style={{ color: '#181717' }} aria-label="GitHub" />
    case 'cloud':
      return <CloudMark className={className} />
  }
}

/** Gradient definitions referenced by `TechLogo` (render once per page). */
export function TechLogoDefs() {
  return (
    <svg aria-hidden width="0" height="0" className="absolute">
      <defs>
        <linearGradient id="hero-aws-fill" x1="0" y1="0" x2="0" y2="512" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#252F3E" />
          <stop offset="0.6" stopColor="#252F3E" />
          <stop offset="0.6" stopColor="#FF9900" />
          <stop offset="1" stopColor="#FF9900" />
        </linearGradient>
      </defs>
    </svg>
  )
}
