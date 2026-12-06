import { motion, useScroll, useSpring } from 'framer-motion'

export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.15 })

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] bg-white/5">
      <motion.div
        className="h-full origin-left bg-gradient-to-r from-neutral-500 via-white to-neutral-400"
        style={{ scaleX }}
      />
    </div>
  )
}
