import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { lazy, Suspense, useEffect, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { pageShellVariants } from './lib/motion'
import { MainLayout } from './components/MainLayout'
import { LoadingScreen } from './components/LoadingScreen'
import { PageSkeleton } from './components/PageSkeleton'
import { HomePage } from './pages/HomePage'

const ServicesPage = lazy(() => import('./pages/ServicesPage').then((m) => ({ default: m.ServicesPage })))
const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })))
const PortfolioPage = lazy(() => import('./pages/PortfolioPage').then((m) => ({ default: m.PortfolioPage })))
const ContactPage = lazy(() => import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })))

export default function App() {
  const [loading, setLoading] = useState(true)
  const location = useLocation()
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const t = window.setTimeout(() => setLoading(false), 1850)
    return () => window.clearTimeout(t)
  }, [])

  if (loading) {
    return <LoadingScreen />
  }

  return (
    <MainLayout>
      <AnimatePresence mode="wait">
        <motion.div
          key={location.pathname}
          variants={pageShellVariants(!!reduceMotion)}
          initial="initial"
          animate="animate"
          exit="exit"
          className="will-change-transform"
        >
          <Suspense fallback={<PageSkeleton />}>
            <Routes location={location}>
              <Route path="/" element={<HomePage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/portfolio" element={<PortfolioPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </motion.div>
      </AnimatePresence>
    </MainLayout>
  )
}
