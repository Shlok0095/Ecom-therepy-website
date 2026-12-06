import { motion } from 'framer-motion'
import { useEffect } from 'react'
import { Link } from 'react-router-dom'

export function NotFoundPage() {
  useEffect(() => {
    document.title = '404 — Page Not Found | ecom therepy'
  }, [])
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 py-24 text-center">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-md">
        <p className="text-sm font-semibold uppercase tracking-widest text-neutral-500">404</p>
        <h1 className="mt-3 font-display text-4xl font-bold text-white sm:text-5xl">Page not found</h1>
        <p className="mt-4 text-slate-400">
          The page you are looking for does not exist or may have moved. Head back to explore services and case
          studies.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/"
            className="rounded-xl bg-white px-6 py-3 text-sm font-semibold text-black shadow-glow transition hover:bg-neutral-200"
          >
            Back to home
          </Link>
          <Link
            to="/contact"
            className="rounded-xl border border-white/15 px-6 py-3 text-sm font-semibold text-neutral-200 transition hover:border-white/35 hover:text-white"
          >
            Contact us
          </Link>
        </div>
      </motion.div>
    </div>
  )
}
