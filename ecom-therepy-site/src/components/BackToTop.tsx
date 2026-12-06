import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useLenis } from '../providers/LenisProvider'
import { springSnappy } from '../lib/motion'

export function BackToTop() {
  const [visible, setVisible] = useState(false)
  const [launch, setLaunch] = useState(false)
  const lenis = useLenis()

  useEffect(() => {
    const onScroll = () => setVisible((window.scrollY || document.documentElement.scrollTop) > 520)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  function goTop() {
    setLaunch(true)
    window.setTimeout(() => {
      if (lenis) lenis.scrollTo(0, { duration: 0.65 })
      else window.scrollTo({ top: 0, behavior: 'smooth' })
      setLaunch(false)
    }, 520)
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          initial={{ opacity: 0, y: 24, scale: 0.85 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.85 }}
          transition={springSnappy}
          className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full border border-white/15 bg-white text-black shadow-glow transition hover:bg-neutral-200"
          onClick={goTop}
          aria-label="Back to top"
          data-cursor="pointer"
        >
          <motion.span
            animate={launch ? { y: [-2, -18, -120], opacity: [1, 1, 0], rotate: [0, -8, -18] } : {}}
            transition={{ duration: 0.55, ease: [0.7, 0, 0.2, 1] }}
          >
            <ArrowUp className="h-6 w-6" strokeWidth={1.75} />
          </motion.span>
        </motion.button>
      )}
    </AnimatePresence>
  )
}
