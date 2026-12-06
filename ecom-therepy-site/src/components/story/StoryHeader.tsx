import { AnimatePresence, motion } from 'framer-motion'
import { Layers, Menu, PauseCircle, Sparkles, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { STORY_SECTIONS } from '../../data/story-sections'
import { useStorySectionIndex } from '../../providers/StorySectionIndexProvider'
import { useLenis } from '../../providers/LenisProvider'
import { useStoryMotion } from '../../providers/StoryMotionProvider'

const routes = [
  { to: '/services', label: 'Services+' },
  { to: '/portfolio', label: 'Case studies' },
  { to: '/about', label: 'Studio page' },
  { to: '/contact', label: 'Contact' },
]

export function StoryHeader() {
  const [open, setOpen] = useState(false)
  const index = useStorySectionIndex()
  const lenis = useLenis()
  const navigate = useNavigate()
  const location = useLocation()
  const { effectiveReduced, userDisabled, toggleUser } = useStoryMotion()

  useEffect(() => { setOpen(false) }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  function scrollToId(id: string) {
    const el = document.getElementById(id)
    if (el && lenis) lenis.scrollTo(el, { offset: -8, duration: 0.72 })
    else if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  function onJump(id: string) {
    scrollToId(id)
    setOpen(false)
  }

  return (
    <>
      <header className="fixed left-0 right-0 top-0 z-50 flex items-start justify-between gap-6 px-6 pb-2 pt-6 sm:px-10 lg:left-12 lg:right-12 lg:top-8 lg:px-0">
        <motion.div
          initial={effectiveReduced ? false : { opacity: 0, scale: 0.92, rotate: -12 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1.1, ease: [0.14, 1, 0.34, 1] }}
        >
          <Link to="/" className="group flex items-center gap-3" data-cursor="pointer">
            <span className="flex h-14 w-14 items-center justify-center rounded-xl border border-white/12 bg-black/40 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-md transition group-hover:border-[#a8b8cf]/50">
              <Layers className="h-7 w-7 text-white" strokeWidth={1.15} />
            </span>
            <span className="hidden flex-col leading-tight sm:flex">
              <span className="font-display text-lg tracking-tight text-white lg:text-xl">ecom therepy</span>
              <span className="text-[10px] font-semibold uppercase tracking-[0.35em] text-neutral-500">Engineering studio</span>
            </span>
          </Link>
        </motion.div>

        <div className="flex items-center gap-3 sm:gap-5">
          <button
            type="button"
            onClick={toggleUser}
            className={`relative flex items-center gap-2 overflow-hidden rounded-full border px-3 py-2 text-[10px] font-bold uppercase tracking-[0.28em] backdrop-blur-md transition sm:px-4 ${
              userDisabled ? 'border-white/10 text-neutral-500' : 'border-[#a8b8cf]/40 text-[#dbe7f5]'
            }`}
            aria-pressed={!userDisabled}
            aria-label={userDisabled ? 'Enable motion' : 'Reduce motion'}
            data-cursor="pointer"
          >
            <span className="relative flex h-4 w-4 items-center justify-center">
              {userDisabled ? <PauseCircle className="h-3.5 w-3.5" strokeWidth={1.5} /> : <Sparkles className="h-3.5 w-3.5" strokeWidth={1.5} />}
            </span>
            <span className="relative hidden h-4 overflow-hidden sm:block sm:h-3.5">
              <span
                className={`flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.9,0,0.1,1)] ${userDisabled ? '-translate-y-full' : 'translate-y-0'}`}
              >
                <span>Motion on</span>
                <span className="text-neutral-500">Motion off</span>
              </span>
            </span>
          </button>

          <nav className="hidden items-center gap-1 lg:flex">
            {STORY_SECTIONS.map((s, i) => (
              <button
                key={s.id}
                type="button"
                data-cursor="pointer"
                onClick={() => scrollToId(s.id)}
                className={`rounded-full px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] transition ${
                  i === index ? 'text-white' : 'text-neutral-500 hover:text-neutral-200'
                }`}
              >
                {s.label}
              </button>
            ))}
          </nav>

          <button
            type="button"
            className="rounded-full border border-white/12 bg-black/40 p-2.5 text-white backdrop-blur-md lg:hidden"
            aria-label="Open menu"
            data-cursor="pointer"
            onClick={() => setOpen(true)}
          >
            <Menu className="h-5 w-5" strokeWidth={1.25} />
          </button>

          <NavLink
            to="/contact"
            data-cursor="pointer"
            className="hidden rounded-full border border-white/15 bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-[0.18em] text-black transition hover:bg-neutral-200 lg:inline-flex"
          >
            Hire us
          </NavLink>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <>
            <motion.button
              type="button"
              aria-label="Close menu"
              className="fixed inset-0 z-[60] bg-black/85 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Site index"
              className="fixed inset-y-0 right-0 z-[70] flex w-[min(100vw,22rem)] flex-col overflow-y-auto border-l border-white/10 bg-black shadow-2xl"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 280, damping: 34 }}
            >
              {/* Header — always visible, shrink-0 so it doesn't compress */}
              <div className="flex shrink-0 items-center justify-between border-b border-white/10 px-6 py-5">
                <span className="text-xs font-bold uppercase tracking-[0.35em] text-neutral-400">Index</span>
                <button type="button" className="rounded-full border border-white/10 p-2" aria-label="Close" onClick={() => setOpen(false)}>
                  <X className="h-5 w-5" strokeWidth={1.25} />
                </button>
              </div>

              {/* Scrollable content area */}
              <div className="flex flex-1 flex-col px-5 py-6">
                {/* Section jumps */}
                <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.35em] text-neutral-600">On this page</p>
                <div className="flex flex-col gap-0.5">
                  {STORY_SECTIONS.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      className="rounded-xl px-3 py-3 text-left transition hover:bg-white/[0.06]"
                      onClick={() => onJump(s.id)}
                    >
                      <span className="block text-[10px] font-bold uppercase tracking-[0.3em] text-neutral-600">//{s.chapter}</span>
                      <span className="mt-0.5 block text-sm font-semibold text-white">{s.label}</span>
                    </button>
                  ))}
                </div>

                <div className="my-6 h-px bg-white/10" />

                {/* Page-level routes */}
                <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.35em] text-neutral-600">Pages</p>
                <div className="flex flex-col gap-2">
                  {routes.map((r) => (
                    <NavLink
                      key={r.to}
                      to={r.to}
                      onClick={() => setOpen(false)}
                      className={({ isActive }) =>
                        [
                          'rounded-xl border px-4 py-3 text-sm font-semibold transition',
                          isActive
                            ? 'border-white/20 bg-white/[0.06] text-white'
                            : 'border-white/10 text-neutral-300 hover:border-[#a8b8cf]/40 hover:text-white',
                        ].join(' ')
                      }
                    >
                      {r.label}
                    </NavLink>
                  ))}
                </div>
              </div>

              {/* CTA — pinned to bottom */}
              <div className="shrink-0 border-t border-white/10 px-5 py-5">
                <button
                  type="button"
                  className="w-full rounded-xl bg-white py-3 text-sm font-semibold text-black transition hover:bg-neutral-100 active:scale-[0.98]"
                  onClick={() => { setOpen(false); navigate('/contact') }}
                >
                  Start a project
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
