/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"DM Serif Display"', 'Georgia', 'Times New Roman', 'serif'],
      },
      colors: {
        brand: {
          muted: '#a3a3a3',
          subtle: '#737373',
        },
      },
      backgroundImage: {
        'hero-gradient':
          'radial-gradient(ellipse 100% 80% at 50% -20%, rgba(255,255,255,0.08), transparent 55%), radial-gradient(ellipse 70% 50% at 100% 0%, rgba(255,255,255,0.05), transparent 50%), linear-gradient(180deg, #000000 0%, #0a0a0a 45%, #000000 100%)',
        'cta-gradient': 'linear-gradient(135deg, #fafafa 0%, #e5e5e5 50%, #d4d4d4 100%)',
      },
      boxShadow: {
        glow: '0 0 48px -12px rgba(255,255,255,0.15)',
        card: '0 24px 48px -12px rgba(0,0,0,0.75)',
      },
      animation: {
        marquee: 'marquee 32s linear infinite',
        float: 'float 6s ease-in-out infinite',
        'spin-slow': 'spin 18s linear infinite',
        shimmer: 'shimmer 2.6s linear infinite',
        mesh: 'mesh 18s ease-in-out infinite',
      },
      keyframes: {
        shimmer: {
          '0%': { transform: 'translateX(-120%) skewX(-12deg)' },
          '100%': { transform: 'translateX(220%) skewX(-12deg)' },
        },
        mesh: {
          '0%, 100%': { transform: 'translate3d(0,0,0) scale(1)' },
          '50%': { transform: 'translate3d(-2%, 1%, 0) scale(1.02)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
      },
    },
  },
  plugins: [],
}
