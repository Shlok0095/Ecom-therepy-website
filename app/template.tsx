'use client'

import { motion } from 'motion/react'
import type { ReactNode } from 'react'

/**
 * Re-mounts on every navigation, giving a quick opacity fade between routes.
 * Opacity only: a transform here would create a containing block and break pinned/sticky children.
 */
export default function Template({ children }: { children: ReactNode }) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  )
}
