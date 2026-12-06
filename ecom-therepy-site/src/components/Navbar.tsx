/**
 * Navbar — rendered ONLY on inner pages (non-home).
 * The homepage uses StoryHeader instead (see MainLayout.tsx).
 * All links here are proper page routes — no section-scroll anchors.
 */
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Layers, Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Magnetic } from './Magnetic'
import { springSnappy } from '../lib/motion'

const navLinks = [
  { to: '/',          label: 'Home',         exact: true },
  { to: '/services',  label: 'Services',     exact: false },
  { to: '/portfolio', label: 'Work',         exact: false },
  { to: '/about',     label: 'About',        exact: false },
  { to: '/contact',   label: 'Contact',      exact: false },
]

export function Navbar() {
  const [open, setOpen]         = useState(false)
  const [hidden, setHidden]     = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const lastY                   = useRef(0)
  const location                = useLocation()

  // Close mobile drawer on route change
  useEffect(() => { setOpen(false) }, [location.pathname])

  // Prevent body scroll while drawer is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  // Auto-hide on scroll down, reveal on scroll up
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY || document.documentElement.scrollTop
      setScrolled(y > 24)
      if (y < 64) { setHidden(false); lastY.current = y; return }
      setHidden(y > lastY.current + 8)
      lastY.current = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      {/* ── Sticky top bar ── */}
      <motion.header
        initial={false}
        animate={{ y: hidden ? -110 : 0 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-black/70 backdrop-blur-2xl"
      >
        <motion.div
          className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8"
          animate={{ height: scrolled ? 58 : 68 }}
          transition={springSnappy}
        >
          {/* Logo */}
          <Magnetic strength={0.12} className="inline-flex shrink-0">
            <Link to="/" aria-label="ecom therepy — home" className="group flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-neutral-950">
                <Layers className="h-[18px] w-[18px] text-white" strokeWidth={1.5} />
              </span>
              <span className="font-display text-base font-semibold tracking-tight text-white sm:text-lg">
                ecom <span className="text-neutral-400">therepy</span>
              </span>
            </Link>
          </Magnetic>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Main navigation">
            {navLinks.map(({ to, label, exact }) => (
              <NavLink
                key={to}
                to={to}
                end={exact}
                data-cursor="pointer"
                className={({ isActive }) =>
                  [
                    'relative rounded-full px-3.5 py-2 text-sm font-medium transition',
                    isActive ? 'text-white' : 'text-neutral-400 hover:text-white',
                  ].join(' ')
                }
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 -z-10 rounded-full bg-white/10 ring-1 ring-white/10"
                        transition={springSnappy}
                      />
                    )}
                    <span className="relative">{label}</span>
                    <motion.span
                      className="pointer-events-none absolute bottom-1 left-3 right-3 h-px origin-center bg-gradient-to-r from-transparent via-white/60 to-transparent"
                      initial={{ scaleX: 0, opacity: 0 }}
                      whileHover={{ scaleX: 1, opacity: 1 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden shrink-0 lg:block">
            <Magnetic strength={0.28}>
              <Link
                to="/contact"
                data-cursor="pointer"
                className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-black transition hover:bg-neutral-100 active:scale-[0.97]"
              >
                Start a project
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
              </Link>
            </Magnetic>
          </div>

          {/* Hamburger */}
          <button
            type="button"
            aria-label="Open navigation menu"
            aria-expanded={open}
            data-cursor="pointer"
            onClick={() => setOpen(true)}
            className="rounded-xl border border-white/10 bg-white/[0.04] p-2 text-white transition hover:bg-white/10 lg:hidden"
          >
            <Menu className="h-5 w-5" strokeWidth={1.5} />
          </button>
        </motion.div>
      </motion.header>

      {/* Spacer so content isn't hidden under the fixed bar */}
      <div className="h-[68px] shrink-0" aria-hidden />

      {/* ── Mobile drawer ── */}
      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop */}
            <motion.div
              role="presentation"
              className="fixed inset-0 z-[60] bg-black/75 backdrop-blur-sm lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />

            {/* Panel — overflow-y-auto so it scrolls on small viewports */}
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Navigation menu"
              className="fixed inset-y-0 right-0 z-[70] flex w-full max-w-[20rem] flex-col overflow-y-auto bg-neutral-950 shadow-2xl lg:hidden"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 32 }}
            >
              {/* Drawer header */}
              <div className="flex shrink-0 items-center justify-between border-b border-white/10 px-5 py-4">
                <span className="font-display text-sm font-semibold text-white">Navigation</span>
                <button
                  type="button"
                  aria-label="Close menu"
                  onClick={() => setOpen(false)}
                  className="rounded-xl border border-white/10 bg-white/[0.04] p-2 text-white"
                >
                  <X className="h-4 w-4" strokeWidth={1.5} />
                </button>
              </div>

              {/* Nav links */}
              <nav className="flex flex-col gap-1 p-4" aria-label="Mobile navigation">
                {navLinks.map(({ to, label, exact }, i) => (
                  <motion.div
                    key={to}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * i, ...springSnappy }}
                  >
                    <NavLink
                      to={to}
                      end={exact}
                      onClick={() => setOpen(false)}
                      className={({ isActive }) =>
                        [
                          'flex w-full items-center rounded-xl px-4 py-3 text-sm font-medium transition',
                          isActive
                            ? 'bg-white/[0.08] text-white'
                            : 'text-neutral-300 hover:bg-white/[0.06] hover:text-white',
                        ].join(' ')
                      }
                    >
                      {label}
                    </NavLink>
                  </motion.div>
                ))}
              </nav>

              {/* Footer CTA — mt-auto pushes it to the bottom */}
              <div className="mt-auto shrink-0 border-t border-white/10 px-4 py-5">
                <Link
                  to="/contact"
                  onClick={() => setOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-2xl bg-white py-3 text-sm font-semibold text-black transition hover:bg-neutral-100 active:scale-[0.97]"
                >
                  Start a project
                  <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
                </Link>
                <p className="mt-3 text-center text-xs text-neutral-600">
                  Email:{' '}
                  <a href="mailto:hello@ecomtherepy.co" className="text-neutral-400 hover:text-white">
                    hello@ecomtherepy.co
                  </a>
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
