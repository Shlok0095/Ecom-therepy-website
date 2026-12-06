'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { CSSProperties } from 'react'

import PillNav from '@/components/reactbits/PillNav'
import { NAV_LINKS, SITE, activeNavHref } from '@/lib/site'

/**
 * Re-skin PillNav as clean frosted white: a restrained hairline, dark inactive links, and a soft light-grey
 * pill (black text) for the active / hovered item. It reads against the white hero and every page.
 */
const NAV_THEME = {
  '--pn-surface': 'rgba(255, 255, 255, 0.9)',
  '--pn-solid': '#ffffff',
  '--pn-edge': 'rgba(0, 0, 0, 0.09)',
  '--pn-rim': 'rgba(255, 255, 255, 0.9)',
  '--pn-shadow': '0 10px 30px -14px rgba(0, 0, 0, 0.18), 0 2px 8px -4px rgba(0, 0, 0, 0.08)',
  '--pn-text': '#333333',
  '--pn-strong': '#000000',
  '--pn-pill': 'linear-gradient(180deg, #f5f5f5 0%, #ececec 100%)',
  '--pn-pill-ink': '#000000',
  '--pn-pill-shadow': 'inset 0 0 0 1px rgba(0, 0, 0, 0.07)',
  '--pn-dot': '#000000',
  '--pn-ring': 'rgba(0, 0, 0, 0.5)',
  '--pn-row-hover': 'rgba(0, 0, 0, 0.04)',
  '--pn-tile': 'linear-gradient(180deg, #ffffff 0%, #f5f5f5 100%)',
  '--pn-tile-rim': 'inset 0 0 0 1px rgba(0, 0, 0, 0.08)',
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
              /* The brand mark's alpha, filled with black so it reads on the white tile. */
              <span
                aria-hidden
                className="block h-full w-full bg-fg"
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
