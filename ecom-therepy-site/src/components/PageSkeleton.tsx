import { motion } from 'framer-motion'

export function PageSkeleton() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-6 px-6">
      <motion.div
        className="h-12 w-12 rounded-full border-2 border-white/20 border-t-white"
        animate={{ rotate: 360 }}
        transition={{ duration: 0.9, repeat: Infinity, ease: 'linear' }}
      />
      <p className="text-xs font-semibold uppercase tracking-[0.35em] text-neutral-500">Loading…</p>
    </div>
  )
}
