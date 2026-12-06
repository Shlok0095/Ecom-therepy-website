import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import type { Service } from '../data/content'
import { services } from '../data/content'
import { Magnetic } from '../components/Magnetic'
import { ServiceIcon } from '../components/ServiceIcon'
import { springSnappy } from '../lib/motion'

export function ServicesPage() {
  const [open, setOpen] = useState<Service | null>(null)

  useEffect(() => {
    document.title = 'Services | ecom therepy'
  }, [])

  return (
    <div className="relative overflow-hidden bg-black px-4 py-20 sm:px-6 lg:px-8">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(14,165,233,0.12),transparent_45%),radial-gradient(circle_at_80%_0%,rgba(139,92,246,0.14),transparent_40%)]" />

      <div className="relative mx-auto max-w-6xl">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={springSnappy}>
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-neutral-500">Services</p>
          <h1 className="mt-4 font-display text-4xl font-bold text-white sm:text-6xl">Bento-grade capability map</h1>
          <p className="mt-6 max-w-2xl text-lg text-slate-400">
            Flip a card for scope. Click to open a fullscreen brief — built for stakeholders who want depth without
            noise.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {services.map((s, i) => (
            <motion.button
              key={s.id}
              type="button"
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 * i, ...springSnappy }}
              onClick={() => setOpen(s)}
              data-cursor="pointer"
              className="flip-card text-left"
            >
              <div className="flip-inner relative h-[300px]">
                <div className="flip-face absolute inset-0 rounded-3xl border border-white/10 bg-white/[0.05] p-7 shadow-card backdrop-blur-2xl">
                  <ServiceIcon service={s} />
                  <h2 className="mt-5 font-display text-xl font-semibold text-white">{s.title}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">{s.description}</p>
                  <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-slate-500">Hover · click</p>
                </div>
                <div className="flip-face flip-back absolute inset-0 rounded-3xl border border-white/15 bg-gradient-to-br from-white/10 via-neutral-950 to-white/5 p-7 shadow-glow backdrop-blur-2xl">
                  <p className="text-sm font-semibold text-neutral-200">Included</p>
                  <ul className="mt-4 space-y-2 text-sm text-slate-100">
                    {s.features.slice(0, 3).map((f) => (
                      <li key={f}>• {f}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[90] flex items-end justify-center bg-black/70 p-4 backdrop-blur-xl sm:items-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
          >
            <motion.div
              className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-[2rem] border border-white/10 bg-neutral-950/95 p-8 shadow-glow sm:p-12"
              initial={{ y: 80, rotateX: 10, opacity: 0, filter: 'blur(12px)' }}
              animate={{ y: 0, rotateX: 0, opacity: 1, filter: 'blur(0px)' }}
              exit={{ y: 60, opacity: 0, filter: 'blur(10px)' }}
              transition={springSnappy}
              onClick={(e) => e.stopPropagation()}
              style={{ transformStyle: 'preserve-3d' }}
            >
              <button
                type="button"
                className="absolute right-5 top-5 rounded-full border border-white/10 p-2 text-slate-300 hover:text-white"
                aria-label="Close"
                onClick={() => setOpen(null)}
              >
                <X className="h-5 w-5" />
              </button>
              <div className="flex items-start gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/5 ring-1 ring-white/10">
                  <ServiceIcon service={open} />
                </div>
                <div>
                  <h2 className="font-display text-3xl font-bold text-white">{open.title}</h2>
                  <p className="mt-3 text-slate-300">{open.description}</p>
                </div>
              </div>
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {open.features.map((f: string) => (
                  <li key={f} className="flex gap-2 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-slate-200">
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-white" />
                    {f}
                  </li>
                ))}
              </ul>
              <div className="mt-10 flex flex-wrap gap-4">
                <Magnetic strength={0.26} className="inline-flex">
                  <Link
                    to="/contact"
                    data-cursor="pointer"
                    className="inline-flex rounded-full bg-white px-8 py-3 text-sm font-semibold text-black transition hover:bg-neutral-200"
                  >
                    Start this engagement
                  </Link>
                </Magnetic>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
