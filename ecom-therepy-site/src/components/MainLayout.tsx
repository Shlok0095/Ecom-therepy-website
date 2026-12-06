import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { registerGsap, ScrollTrigger } from '../lib/gsap'
import { StorySectionIndexProvider } from '../providers/StorySectionIndexProvider'
import { BackToTop } from './BackToTop'
import { Footer } from './Footer'
import { Navbar } from './Navbar'
import { ScrollProgress } from './ScrollProgress'
import { StoryHeader } from './story/StoryHeader'

export function MainLayout({ children }: { children: React.ReactNode }) {
  const location = useLocation()
  const isStoryHome = location.pathname === '/'

  useEffect(() => {
    registerGsap()
    ScrollTrigger.refresh()
  }, [location.pathname])

  if (isStoryHome) {
    return (
      <div className="relative z-10 flex min-h-screen flex-col" style={{ isolation: 'isolate' }}>
        <StorySectionIndexProvider>
          <StoryHeader />
          <main className="flex-1">{children}</main>
        </StorySectionIndexProvider>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen flex-col bg-black">
      <ScrollProgress />
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <BackToTop />
    </div>
  )
}
