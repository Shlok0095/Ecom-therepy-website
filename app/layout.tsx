import { GeistSans } from 'geist/font/sans'
import type { Metadata, Viewport } from 'next'

import ClickSpark from '@/components/reactbits/ClickSpark'
import FloatingContact from '@/components/site/FloatingContact'
import Footer from '@/components/site/Footer'
import Header from '@/components/site/Header'
import ScrollProgress from '@/components/site/ScrollProgress'
import SiteLoader from '@/components/site/SiteLoader'
import { LOADER_BOOT_SCRIPT } from '@/lib/loader'
import { SITE } from '@/lib/site'

import './globals.css'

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
  themeColor: '#FFFFFF',
  colorScheme: 'light',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // suppressHydrationWarning: the boot script below sets data-loader on <html> before React hydrates.
    <html lang="en" className={GeistSans.variable} suppressHydrationWarning>
      <body className="bg-graphite font-sans text-base text-fg-body antialiased">
        <script dangerouslySetInnerHTML={{ __html: LOADER_BOOT_SCRIPT }} />
        <noscript>
          <style>{'#site-loader{display:none!important}'}</style>
        </noscript>
        <SiteLoader />
        <a
          href="#main"
          className="sr-only z-[100] rounded-xl bg-violet px-5 py-3 text-sm font-medium text-on-primary focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <ClickSpark sparkColor="#333333" sparkSize={9} sparkRadius={20} sparkCount={7} sparkWidth={1.5} duration={480}>
          <ScrollProgress />
          <Header />
          <main id="main" className="relative">
            {children}
          </main>
          <Footer />
        </ClickSpark>
        <FloatingContact />
      </body>
    </html>
  )
}
