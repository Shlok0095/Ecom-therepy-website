import { AnimatePresence, motion, PanInfo } from 'framer-motion'
import { ArrowLeft, ArrowRight, X } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import type { CaseStudy } from '../data/content'
import { caseStudies } from '../data/content'
import { springSnappy } from '../lib/motion'

const filters: Array<CaseStudy['category'] | 'All'> = ['All', 'Web', 'Cloud', 'AI', 'Security']

export function PortfolioPage() {
  const [cat, setCat] = useState<(typeof filters)[number]>('All')
  const [open, setOpen] = useState<CaseStudy | null>(null)

  useEffect(() => {
    document.title = open
      ? `${open.title} — Case Study | ecom therepy`
      : 'Case Studies | ecom therepy'
  }, [open])
  const [dir, setDir] = useState(0)

  const filtered = useMemo(
    () => (cat === 'All' ? caseStudies : caseStudies.filter((c) => c.category === cat)),
    [cat]
  )

  function openAt(cs: CaseStudy) {
    setDir(0)
    setOpen(cs)
  }

  function next() {
    if (!open) return
    const list = filtered
    const idx = list.findIndex((c) => c.id === open.id)
    const n = list[(idx + 1) % list.length]
    setDir(1)
    setOpen(n)
  }

  function prev() {
    if (!open) return
    const list = filtered
    const idx = list.findIndex((c) => c.id === open.id)
    const n = list[(idx - 1 + list.length) % list.length]
    setDir(-1)
    setOpen(n)
  }

  function onDragEnd(_: unknown, info: PanInfo) {
    if (!open) return
    if (info.offset.x < -80) next()
    else if (info.offset.x > 80) prev()
  }

  return (
    <div className="relative overflow-hidden bg-black px-4 py-20 sm:px-6 lg:px-8">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_10%_20%,rgba(255,255,255,0.06),transparent_45%),radial-gradient(circle_at_90%_10%,rgba(255,255,255,0.05),transparent_40%)]" />

      <div className="relative mx-auto max-w-7xl">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={springSnappy}>
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-neutral-500">Portfolio</p>
          <h1 className="mt-4 font-display text-4xl font-bold text-white sm:text-6xl">Case studies in depth</h1>
          <p className="mt-5 max-w-2xl text-lg text-slate-400">
            Morphing filters, 3D tilt cards, and a fullscreen takeover with sideways “next project” navigation.
          </p>
        </motion.div>

        <div className="mt-10 flex flex-wrap gap-2">
          {filters.map((f) => (
            <motion.button
              key={f}
              type="button"
              data-cursor="pointer"
              onClick={() => setCat(f)}
              className={`relative overflow-hidden rounded-full px-5 py-2 text-sm font-semibold ${
                cat === f ? 'text-black' : 'border border-white/10 bg-white/[0.04] text-slate-300 hover:border-white/25'
              }`}
              whileTap={{ scale: 0.97 }}
            >
              {cat === f && (
                <motion.span
                  layoutId="pf-pill"
                  className="absolute inset-0 -z-10 bg-white"
                  transition={springSnappy}
                />
              )}
              {f}
            </motion.button>
          ))}
        </div>

        <motion.div layout className="mt-14 grid gap-8 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filtered.map((c) => (
              <motion.article
                key={c.id}
                layout
                initial={{ opacity: 0, y: 30, rotateX: 10, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, rotateX: -8, scale: 0.95, filter: 'blur(8px)' }}
                transition={springSnappy}
                className="group relative cursor-pointer overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03]"
                style={{ transformStyle: 'preserve-3d' }}
                onClick={() => openAt(c)}
                whileHover={{ rotateX: 5, rotateY: -5, scale: 1.01 }}
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <img src={c.image} alt="" className="img-duotone h-full w-full object-cover transition duration-700 group-hover:scale-105" loading="lazy" />
                </div>
                <div className="space-y-2 p-7">
                  <div className="flex flex-wrap gap-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    <span className="rounded-full bg-white/10 px-3 py-1 text-neutral-200">{c.category}</span>
                    <span className="rounded-full bg-white/5 px-3 py-1">{c.tag}</span>
                  </div>
                  <h2 className="font-display text-2xl font-bold text-white">{c.title}</h2>
                  <p className="text-sm text-slate-400">{c.headline}</p>
                  <p className="text-sm font-medium text-neutral-300">{c.result}</p>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[95] bg-black/80 backdrop-blur-2xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
          >
            <motion.div
              key={open.id}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.12}
              onDragEnd={onDragEnd}
              className="mx-auto flex h-full max-w-6xl flex-col px-4 py-8 sm:px-8"
              initial={{ x: dir > 0 ? 120 : dir < 0 ? -120 : 0, opacity: 0, rotateY: dir ? 10 : 0 }}
              animate={{ x: 0, opacity: 1, rotateY: 0 }}
              exit={{ opacity: 0, filter: 'blur(12px)' }}
              transition={springSnappy}
              onClick={(e) => e.stopPropagation()}
              style={{ transformStyle: 'preserve-3d' }}
            >
              <div className="flex items-center justify-between gap-4">
                <div className="flex gap-2">
                  <button type="button" className="rounded-full border border-white/10 px-4 py-2 text-sm text-white hover:bg-white/5" onClick={prev}>
                    <span className="inline-flex items-center gap-2">
                      <ArrowLeft className="h-4 w-4" /> Prev
                    </span>
                  </button>
                  <button type="button" className="rounded-full border border-white/10 px-4 py-2 text-sm text-white hover:bg-white/5" onClick={next}>
                    <span className="inline-flex items-center gap-2">
                      Next <ArrowRight className="h-4 w-4" />
                    </span>
                  </button>
                </div>
                <button type="button" aria-label="Close" className="rounded-full border border-white/10 p-2 text-white" onClick={() => setOpen(null)}>
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-6 grid flex-1 gap-8 overflow-y-auto pb-10 lg:grid-cols-2">
                <motion.div
                  className="overflow-hidden rounded-[2rem] border border-white/10"
                  initial={{ scale: 1.08 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                >
                  <img src={open.image} alt="" className="img-duotone h-full max-h-[52vh] w-full object-cover" />
                </motion.div>
                <div className="space-y-5 text-slate-200">
                  <p className="text-xs font-semibold uppercase tracking-[0.35em] text-neutral-400">
                    {open.category} · {open.tag}
                  </p>
                  <h2 className="font-display text-4xl font-bold text-white">{open.title}</h2>
                  <p className="text-lg text-slate-300">{open.headline}</p>
                  <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
                    <p className="text-sm text-slate-400">
                      <span className="font-semibold text-slate-200">Challenge · </span>
                      {open.challenge}
                    </p>
                    <p className="mt-4 text-sm text-slate-400">
                      <span className="font-semibold text-slate-200">Solution · </span>
                      {open.solution}
                    </p>
                    <p className="mt-4 text-sm font-semibold text-neutral-300">{open.result}</p>
                  </div>
                  <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-300">Impact snapshot</p>
                    <div className="mt-4 h-3 w-full overflow-hidden rounded-full bg-white/10">
                      <motion.div className="h-full rounded-full bg-gradient-to-r from-neutral-600 via-white to-neutral-500" initial={{ width: '12%' }} animate={{ width: '88%' }} transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }} />
                    </div>
                    <p className="mt-3 text-xs text-slate-400">Illustrative programme momentum — not a live metric feed.</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
