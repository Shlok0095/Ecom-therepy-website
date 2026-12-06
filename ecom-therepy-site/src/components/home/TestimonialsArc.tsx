import { motion, PanInfo } from 'framer-motion'
import { Star } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { testimonials } from '../../data/content'

export function TestimonialsArc() {
  const [active, setActive] = useState(0)
  const [typed, setTyped] = useState('')
  const q = testimonials[active].quote

  useEffect(() => {
    const id = window.setInterval(() => setActive((a) => (a + 1) % testimonials.length), 7200)
    return () => window.clearInterval(id)
  }, [])

  useEffect(() => {
    setTyped('')
    let i = 0
    const id = window.setInterval(() => {
      i += 1
      setTyped(q.slice(0, i))
      if (i >= q.length) window.clearInterval(id)
    }, 18)
    return () => window.clearInterval(id)
  }, [active, q])

  function onDragEnd(_: unknown, info: PanInfo) {
    const dx = info.offset.x
    if (dx < -60) setActive((a) => (a + 1) % testimonials.length)
    else if (dx > 60) setActive((a) => (a - 1 + testimonials.length) % testimonials.length)
  }

  const order = useMemo(() => {
    const len = testimonials.length
    return Array.from({ length: len }, (_, i) => (active + i - 1 + len) % len)
  }, [active])

  return (
    <div className="relative mx-auto max-w-6xl px-4">
      <div
        className="relative h-[420px] [perspective:1200px] sm:h-[460px]"
        style={{ perspectiveOrigin: '50% 40%' }}
      >
        <motion.div
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.12}
          onDragEnd={onDragEnd}
          className="relative mx-auto flex h-full max-w-4xl items-center justify-center gap-4 sm:gap-8"
        >
          {order.map((idx, slot) => {
            const t = testimonials[idx]
            const isActive = idx === active
            const offset = slot - 1
            const rotateY = offset * -20
            const translateX = offset * 118
            const scale = isActive ? 1 : 0.86
            const opacity = isActive ? 1 : 0.42
            return (
              <motion.article
                key={t.id}
                layout
                className="absolute left-1/2 top-1/2 w-[min(92vw,22rem)] origin-center -translate-x-1/2 -translate-y-1/2 rounded-3xl border border-white/10 bg-white/[0.06] p-6 shadow-card backdrop-blur-2xl sm:w-96"
                animate={{
                  x: translateX,
                  rotateY,
                  scale,
                  opacity,
                  zIndex: isActive ? 30 : 20 - Math.abs(offset),
                  filter: isActive ? 'blur(0px)' : 'blur(2px)',
                }}
                transition={{ type: 'spring', stiffness: 260, damping: 30 }}
                style={{ transformStyle: 'preserve-3d' }}
              >
                <div className="flex items-center justify-between gap-3">
                  <img src={t.avatar} alt="" className="img-duotone h-14 w-14 rounded-2xl object-cover ring-2 ring-white/20" />
                  <img src={t.logo} alt="" className="h-6 w-auto opacity-70" />
                </div>
                <div className="mt-3 flex gap-0.5">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-white/90 text-white/90" strokeWidth={1.25} />
                  ))}
                </div>
                <p className="mt-4 min-h-[7.5rem] text-sm leading-relaxed text-slate-200 sm:text-base">
                  {isActive ? `“${typed}”` : `“${t.quote.slice(0, 120)}…”`}
                </p>
                <div className="mt-5 border-t border-white/10 pt-4">
                  <p className="font-semibold text-white">{t.name}</p>
                  <p className="text-xs text-slate-400">
                    {t.role} · {t.company}
                  </p>
                </div>
              </motion.article>
            )
          })}
        </motion.div>
      </div>
      <div className="mt-6 flex justify-center gap-2">
        {testimonials.map((t, i) => (
          <button
            key={t.id}
            type="button"
            aria-label={`Show testimonial ${i + 1}`}
            onClick={() => setActive(i)}
            className={`h-2 rounded-full transition-all ${i === active ? 'w-10 bg-gradient-to-r from-neutral-400 to-white' : 'w-2 bg-white/15 hover:bg-white/25'}`}
          />
        ))}
      </div>
    </div>
  )
}
