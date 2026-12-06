import type { Config } from 'tailwindcss'

/**
 * Ecom Therapy design tokens — the single source for colour, type, radius and shadow.
 *
 * Identity: a bright, minimal, Vercel-inspired interface. White is the dominant background, black carries the
 * headings and primary actions, greys carry secondary text and borders, and orange is a restrained accent
 * (a highlighted word, the progress bars, small dots). The token names below (violet, cyan, stage, midnight…)
 * are kept from earlier themes so existing class names keep working, but every value is now white / grey / black:
 * `violet` is the black primary, `cyan` a secondary grey, `midnight` the alternate-section grey, and so on.
 * Semantic CSS variables for the same values live in globals.css.
 *
 * The home hero and services showcase draw their laptops with dark device screens (as product shots do);
 * those illustrations use fixed colour values and do not follow these tokens.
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
        /* Surfaces */
        graphite: '#FFFFFF', // page background
        haze: '#FAFAFA', // secondary background: footer
        midnight: '#F7F7F7', // alternate section background
        charcoal: '#FFFFFF', // cards and panels
        slate: '#FCFCFC', // subtly elevated: featured panels, hover rows
        ash: '#F5F5F5', // hover surface
        /* Primary (black): actions and fills. Text on a `bg-violet` fill is `text-on-primary`. */
        violet: {
          DEFAULT: '#000000', // primary button / fill
          hover: '#333333', // primary hover / active
          soft: '#333333', // links, icons and labels
          deep: '#EAEAEA', // tinted panels
        },
        'on-primary': '#FFFFFF',
        /* Secondary neutral: check marks, small figures */
        cyan: {
          DEFAULT: '#666666',
          deep: '#888888',
        },
        /* Orange accent, used sparingly: one highlighted word, progress bars, small dots */
        accent: {
          DEFAULT: '#FF8A3D',
          coral: '#F45B4A',
          amber: '#FFB347',
        },
        /* Text */
        fg: '#000000', // headings and strong text
        'fg-body': '#333333', // primary body text
        'fg-muted': '#666666', // secondary text, descriptions
        'fg-dim': '#888888', // muted text, placeholders
        'fg-disabled': '#AAAAAA', // disabled text
        /* Lines */
        line: {
          DEFAULT: '#EAEAEA', // hairlines and card borders
          subtle: '#F0F0F0', // quietest dividers
          strong: '#DCDCDC', // emphasised borders
          hover: '#BDBDBD', // hovered borders
        },
        /* Hero text (the home hero is a white surface like the rest of the site) */
        stage: {
          ink: '#000000',
          body: '#666666',
          muted: '#888888',
        },
      },
      fontFamily: {
        sans: ['var(--font-geist-sans)', 'system-ui', 'sans-serif'],
        /** Only for the code-editor illustration in the hero (a real editor uses a monospace face). */
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Consolas', 'monospace'],
      },
      /* Type scale — Geist. Size, line-height, tracking and weight travel together. */
      fontSize: {
        'fluid-hero': ['clamp(2.5rem, 5.4vw, 4.4rem)', { lineHeight: '1.05', letterSpacing: '-0.035em', fontWeight: '800' }],
        'fluid-h1': ['clamp(2rem, 3.8vw, 3.1rem)', { lineHeight: '1.1', letterSpacing: '-0.03em', fontWeight: '700' }],
        'fluid-h2': ['clamp(1.65rem, 2.8vw, 2.4rem)', { lineHeight: '1.15', letterSpacing: '-0.025em', fontWeight: '650' }],
        'fluid-h3': ['clamp(1.2rem, 1.7vw, 1.45rem)', { lineHeight: '1.3', letterSpacing: '-0.015em', fontWeight: '600' }],
        'fluid-lead': ['clamp(1rem, 1.2vw, 1.125rem)', { lineHeight: '1.7', fontWeight: '400' }],
      },
      maxWidth: {
        site: '80rem',
      },
      boxShadow: {
        /* Light UI: depth comes from a hairline and a very soft, tight drop shadow. */
        card: '0 1px 2px rgba(0, 0, 0, 0.04)',
        lift: '0 14px 32px -18px rgba(0, 0, 0, 0.16), 0 2px 6px rgba(0, 0, 0, 0.04)',
        btn: '0 1px 2px rgba(0, 0, 0, 0.16), 0 8px 18px -10px rgba(0, 0, 0, 0.35)',
        'btn-hover': '0 1px 2px rgba(0, 0, 0, 0.18), 0 12px 24px -10px rgba(0, 0, 0, 0.4)',
        /* The hero's one floating chip. */
        stage: '0 1px 2px rgba(0, 0, 0, 0.05), 0 10px 28px -16px rgba(0, 0, 0, 0.14)',
      },
    },
  },
  plugins: [],
}

export default config
