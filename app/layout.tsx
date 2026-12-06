import type { Metadata, Viewport } from 'next'
import { Poppins } from 'next/font/google'

import ClickSpark from '@/components/reactbits/ClickSpark'
import Footer from '@/components/site/Footer'
import Header from '@/components/site/Header'
import ScrollProgress from '@/components/site/ScrollProgress'
import { SITE } from '@/lib/site'

import './globals.css'

/** One typeface for the whole site. next/font self-hosts it and sets a size-matched fallback, so swapping causes no layout shift. */
const poppins = Poppins({
  subsets: ['latin'],
  variable: '--font-sans',
  weight: ['400', '500', '600', '700'],
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} | Software Engineering & Cloud Services`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  openGraph: {
    type: 'website',
    siteName: SITE.name,
    title: `${SITE.name} | Software Engineering & Cloud Services`,
    description: SITE.description,
  },
}

export const viewport: Viewport = {
  themeColor: '#151720',
  colorScheme: 'dark',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={poppins.variable}>
      <body className="bg-graphite font-sans text-base text-fg-muted antialiased">
        <a
          href="#main"
          className="sr-only z-[100] rounded-xl bg-violet px-5 py-3 text-sm font-medium text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <ClickSpark sparkColor="#A18BFF" sparkSize={9} sparkRadius={20} sparkCount={7} sparkWidth={1.5} duration={480}>
          <ScrollProgress />
          <Header />
          <main id="main" className="relative">
            {children}
          </main>
          <Footer />
        </ClickSpark>
      </body>
    </html>
  )
}
