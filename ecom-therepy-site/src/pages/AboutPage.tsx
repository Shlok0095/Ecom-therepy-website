import { motion } from 'framer-motion'
import { Lightbulb, Sparkles, Target } from 'lucide-react'
import { useEffect, useLayoutEffect, useRef } from 'react'
import { brand, milestones, stats, team, values } from '../data/content'
import { gsap, registerGsap } from '../lib/gsap'
import { springSnappy } from '../lib/motion'

const valueIcons = [Target, Lightbulb, Sparkles]

export function AboutPage() {
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    document.title = 'About | ecom therepy'
  }, [])

  useLayoutEffect(() => {
    registerGsap()
    const el = root.current
    if (!el) return
    const ctx = gsap.context(() => {
      stats.forEach((s, i) => {
        const node = el.querySelector(`[data-stat="${i}"]`) as HTMLElement | null
        const card = el.querySelector(`[data-stat-card="${i}"]`) as HTMLElement | null
        if (!node || !card) return
        const obj = { v: 0 }
        const isInt = Number.isInteger(s.value)
        gsap.to(obj, {
          v: s.value,
          duration: 1.85,
          ease: 'power3.out',
          scrollTrigger: { trigger: card, start: 'top 85%' },
          onUpdate: () => {
            const core = isInt ? Math.round(obj.v).toString() : obj.v.toFixed(1)
            node.textContent = `${core}${s.suffix}`
          },
        })
      })
    }, el)
    return () => ctx.revert()
  }, [])

  return (
    <div ref={root} className="bg-black px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.section initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={springSnappy} className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-neutral-500">About {brand.name}</p>
          <h1 className="mt-4 font-display text-4xl font-bold text-white sm:text-6xl">Mission-built for serious programmes</h1>
          <p className="mt-6 text-lg text-slate-400">
            We help organisations ship dependable software in the cloud era — with pragmatic security, measurable quality, and teams that communicate with cinematic clarity.
          </p>
        </motion.section>

        <section className="mt-20 grid gap-10 lg:grid-cols-3">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              data-stat-card={i}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.06 * i, ...springSnappy }}
              className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 text-center shadow-card backdrop-blur-xl"
            >
              <p className="font-display text-5xl font-black sm:text-6xl">
                <span
                  data-stat={i}
                  className="bg-gradient-to-r from-white to-neutral-400 bg-clip-text text-transparent"
                >
                  0{s.suffix}
                </span>
              </p>
              <p className="mt-3 text-sm font-semibold uppercase tracking-wider text-slate-500">{s.label}</p>
            </motion.div>
          ))}
        </section>

        <section className="mt-24">
          <h2 className="font-display text-3xl font-bold text-white">Team</h2>
          <p className="mt-3 text-slate-400">Circular cards with depth — click to focus (desktop hover for bio teaser).</p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((m, i) => (
              <motion.div
                key={m.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.05 * i, ...springSnappy }}
                whileHover={{ rotateX: 6, rotateY: -6, scale: 1.02 }}
                className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] shadow-card backdrop-blur-xl"
                style={{ transformStyle: 'preserve-3d' }}
              >
                <img src={m.img} alt="" className="img-duotone aspect-square w-full object-cover" loading="lazy" />
                <div className="p-5">
                  <p className="font-semibold text-white">{m.name}</p>
                  <p className="text-sm text-slate-400">{m.role}</p>
                  <p className="mt-3 text-sm text-slate-500">{m.bio}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="mt-24">
          <h2 className="font-display text-3xl font-bold text-white">Timeline</h2>
          <div className="relative mt-10 overflow-x-auto pb-4">
            <div className="flex min-w-[720px] gap-6">
              {milestones.map((ms, i) => (
                <motion.div
                  key={ms.year}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.07 * i, ...springSnappy }}
                  className="relative flex-1 rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.07] to-transparent p-6"
                >
                  <p className="text-sm font-semibold text-neutral-400">{ms.year}</p>
                  <h3 className="mt-2 font-display text-lg font-semibold text-white">{ms.title}</h3>
                  <p className="mt-2 text-sm text-slate-400">{ms.body}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-24">
          <h2 className="font-display text-3xl font-bold text-white">Culture</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {values.map((v, i) => {
              const Icon = valueIcons[i % valueIcons.length]
              return (
                <motion.div
                  key={v.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.06 * i, ...springSnappy }}
                  className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl"
                >
                  <Icon className="h-8 w-8 text-neutral-300" strokeWidth={1.25} />
                  <h3 className="mt-4 font-display text-lg font-semibold text-white">{v.title}</h3>
                  <p className="mt-2 text-sm text-slate-400">{v.body}</p>
                </motion.div>
              )
            })}
          </div>
        </section>
      </div>
    </div>
  )
}
