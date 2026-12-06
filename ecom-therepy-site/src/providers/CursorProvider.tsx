import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useEffect, useState } from 'react'

const spring = { stiffness: 520, damping: 38, mass: 0.42 }

function useFinePointerDesktop() {
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    // Fine pointer = mouse/trackpad; exclude coarse touch-first devices.
    // 768px: laptops/small desktops still get the custom cursor (1024 was too strict).
    const mq = window.matchMedia('(pointer: fine) and (min-width: 768px)')
    const apply = () => {
      const on = mq.matches
      setEnabled(on)
      document.documentElement.classList.toggle('custom-cursor', on)
      if (on) {
        document.documentElement.style.setProperty('cursor', 'none', 'important')
        document.body.style.setProperty('cursor', 'none', 'important')
      } else {
        document.documentElement.style.removeProperty('cursor')
        document.body.style.removeProperty('cursor')
        document.documentElement.classList.remove('custom-cursor')
      }
    }
    apply()
    mq.addEventListener('change', apply)
    return () => {
      mq.removeEventListener('change', apply)
      document.documentElement.style.removeProperty('cursor')
      document.body.style.removeProperty('cursor')
      document.documentElement.classList.remove('custom-cursor')
    }
  }, [])

  return enabled
}

export function CursorProvider({ children }: { children: React.ReactNode }) {
  const enabled = useFinePointerDesktop()
  const [hover, setHover] = useState(false)
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, spring)
  const sy = useSpring(y, spring)

  useEffect(() => {
    if (!enabled) return

    const move = (e: MouseEvent | PointerEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      const el = document.elementFromPoint(e.clientX, e.clientY) as HTMLElement | null
      const interactive = el?.closest(
        'a,button,[role="button"],input,textarea,select,label,[data-cursor="pointer"],[data-magnetic],[tabindex]:not([tabindex="-1"])'
      )
      setHover(!!interactive)
    }

    // Both events: some Windows setups emit mousemove more reliably than pointermove for hover chrome.
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('mousemove', move, { passive: true })

    const leave = () => {
      x.set(-100)
      y.set(-100)
      setHover(false)
    }
    window.addEventListener('blur', leave)

    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('mousemove', move)
      window.removeEventListener('blur', leave)
    }
  }, [enabled, x, y])

  return (
    <>
      {children}
      {enabled && (
        <motion.div
          aria-hidden
          className="pointer-events-none fixed left-0 top-0 z-[9998]"
          style={{ x: sx, y: sy, translateX: '-50%', translateY: '-50%' }}
        >
          <motion.div
            className="rounded-full bg-white shadow-[0_0_0_1px_rgba(255,255,255,0.35)]"
            animate={{
              width: hover ? 42 : 10,
              height: hover ? 42 : 10,
              opacity: hover ? 0.62 : 0.95,
              boxShadow: hover
                ? '0 0 0 1px rgba(255,255,255,0.5), 0 0 28px rgba(255,255,255,0.25)'
                : '0 0 0 1px rgba(255,255,255,0.25), 0 0 14px rgba(255,255,255,0.12)',
            }}
            transition={{ type: 'spring', stiffness: 520, damping: 34 }}
          />
        </motion.div>
      )}
    </>
  )
}
