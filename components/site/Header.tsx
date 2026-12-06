'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { CSSProperties } from 'react'

import PillNav from '@/components/reactbits/PillNav'
import { NAV_LINKS, SITE, activeNavHref } from '@/lib/site'

/**
 * Re-skin PillNav as smoked glass: translucent graphite, a restrained hairline, muted inactive links,
 * and a soft-violet pill for the active / hovered item. It reads against both the light home hero
 * and the dark pages.
 */
const NAV_THEME = {
  '--pn-surface': 'rgba(21, 23, 32, 0.9)',
  '--pn-solid': '#151720',
  '--pn-edge': 'rgba(255, 255, 255, 0.1)',
  '--pn-rim': 'rgba(255, 255, 255, 0.06)',
  '--pn-shadow': '0 18px 40px -18px rgba(8, 10, 20, 0.65), 0 4px 12px -6px rgba(8, 10, 20, 0.45)',
  '--pn-text': '#a6adbd',
  '--pn-strong': '#f5f5fa',
  '--pn-pill': 'linear-gradient(180deg, rgba(138, 112, 240, 0.4) 0%, rgba(118, 88, 232, 0.26) 100%)',
  '--pn-pill-ink': '#f5f5fa',
  '--pn-pill-shadow': 'inset 0 0 0 1px rgba(161, 139, 255, 0.32), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
  '--pn-dot': '#a18bff',
  '--pn-ring': 'rgba(161, 139, 255, 0.6)',
  '--pn-row-hover': 'rgba(255, 255, 255, 0.05)',
  '--pn-tile': 'linear-gradient(180deg, #272d3c 0%, #1c202b 100%)',
  '--pn-tile-rim': 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.06)',
  '--pn-mark': '34px',
} as CSSProperties

export default function Header() {
  const pathname = usePathname() ?? '/'

  return (
    <header className="fixed inset-x-0 top-0 z-50 overflow-x-clip px-4 pt-4 md:px-6 md:pt-5">
      <div className="mx-auto flex max-w-site items-center">
        {/*
          The nav is the header's only control, so it is centred. (Collapsed on small screens, PillNav fills this
          row: logo left, menu button right.) PillNav keeps an invisible, full-width measuring row; clip it
          horizontally so it can't widen the page.
        */}
        <div className="flex min-w-0 flex-1 justify-center overflow-x-clip">
          <PillNav
            layout="split"
            size="md"
            logoHref="/"
            logoAlt={`${SITE.name} — home`}
            logo={
              /* The brand mark's alpha, filled with soft violet so it reads on the dark tile. */
              <span
                aria-hidden
                className="block h-full w-full bg-violet-soft"
                style={{
                  maskImage: 'url(/branding/ecom-therapy-mark.png)',
                  WebkitMaskImage: 'url(/branding/ecom-therapy-mark.png)',
                  maskSize: 'contain',
                  WebkitMaskSize: 'contain',
                  maskRepeat: 'no-repeat',
                  WebkitMaskRepeat: 'no-repeat',
                  maskPosition: 'center',
                  WebkitMaskPosition: 'center',
                }}
              />
            }
            items={NAV_LINKS.map((l) => ({ label: l.label, href: l.href }))}
            activeHref={activeNavHref(pathname) ?? ''}
            linkComponent={Link}
            itemStyle="plain"
            indicator="pill"
            hoverEffect="fill"
            style={NAV_THEME}
          />
        </div>
      </div>
    </header>
  )
}
