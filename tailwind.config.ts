import type { Config } from 'tailwindcss'

/**
 * Ecom Therapy design tokens — the single source for colour, type, radius and shadow.
 *
 * Identity: a dark graphite interface (four elevation steps) with one electric-violet accent, a quiet
 * cyan secondary and cool-white type. The animated home hero is the one deliberately LIGHT surface
 * (lavender / ice-blue); its text uses the `stage-*` inks so it stays readable on that light ground.
 * Semantic CSS variables for the same values live in globals.css.
 */
const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        /* Surfaces — each step up is one elevation */
        midnight: '#101522', // deepest: footer, alternate sections
        graphite: '#151720', // page background
        charcoal: '#1C202B', // cards and panels
        slate: '#252B39', // raised: hover, inputs, featured panels
        /* Accents */
        violet: {
          DEFAULT: '#7658E8', // electric violet: primary actions, fills
          hover: '#8A70F0', // soft-lavender lift for hover / active
          soft: '#A18BFF', // soft violet: links, icons and labels on dark
          deep: '#4B34A8', // deep violet: tinted panels
        },
        cyan: {
          DEFAULT: '#43D9E8', // subtle cyan: figures, checks, progress end-points (sparingly)
          deep: '#1FA9BA',
        },
        /* Text on dark */
        fg: '#F5F5FA', // headings and strong text
        'fg-muted': '#A6ADBD', // body and secondary text
        'fg-dim': '#7C8497', // metadata, placeholders
        /* Lines on dark */
        line: {
          DEFAULT: '#2A3041', // hairlines and card borders
          strong: '#394058', // hovered / emphasised borders
        },
        /* Light stage: text on the home hero's lavender background ONLY */
        stage: {
          ink: '#131828',
          body: '#3D4B63',
          muted: '#5A6A85',
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        /** Only for the code-editor illustration in the hero (a real editor uses a monospace face). */
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Consolas', 'monospace'],
      },
      /* Type scale — Poppins. Size, line-height, tracking and weight travel together. */
      fontSize: {
        'fluid-hero': ['clamp(2.5rem, 5.4vw, 4.4rem)', { lineHeight: '1.08', letterSpacing: '-0.025em', fontWeight: '700' }],
        'fluid-h1': ['clamp(2rem, 3.8vw, 3.1rem)', { lineHeight: '1.14', letterSpacing: '-0.02em', fontWeight: '700' }],
        'fluid-h2': ['clamp(1.65rem, 2.8vw, 2.4rem)', { lineHeight: '1.2', letterSpacing: '-0.015em', fontWeight: '600' }],
        'fluid-h3': ['clamp(1.2rem, 1.7vw, 1.45rem)', { lineHeight: '1.3', letterSpacing: '-0.01em', fontWeight: '600' }],
        'fluid-lead': ['clamp(1rem, 1.2vw, 1.125rem)', { lineHeight: '1.7', fontWeight: '400' }],
      },
      maxWidth: {
        site: '80rem',
      },
      boxShadow: {
        /* Dark UI: depth comes from a faint top highlight + a deep, tight drop shadow. */
        card: 'inset 0 1px 0 rgba(255, 255, 255, 0.04), 0 18px 36px -24px rgba(0, 0, 0, 0.7)',
        lift: 'inset 0 1px 0 rgba(255, 255, 255, 0.06), 0 28px 48px -26px rgba(0, 0, 0, 0.85)',
        btn: 'inset 0 1px 0 rgba(255, 255, 255, 0.2), 0 10px 22px -12px rgba(118, 88, 232, 0.75)',
        'btn-hover': 'inset 0 1px 0 rgba(255, 255, 255, 0.26), 0 14px 26px -12px rgba(138, 112, 240, 0.8)',
        /* The light hero's one floating chip. */
        stage: '0 1px 2px rgba(19, 24, 40, 0.05), 0 12px 32px -18px rgba(75, 52, 168, 0.28)',
      },
    },
  },
  plugins: [],
}

export default config
