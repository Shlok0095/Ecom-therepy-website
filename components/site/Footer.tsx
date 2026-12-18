import Link from 'next/link'
import { FaInstagram, FaLinkedinIn, FaWhatsapp } from 'react-icons/fa'

import BrandLogo from '@/components/BrandLogo'
import { IconButton } from '@/components/ui/Button'
import Container from '@/components/ui/Container'
import { CONTACT, telHref } from '@/lib/contact'
import { services } from '@/lib/content'
import { NAV_LINKS, SITE } from '@/lib/site'
import { SOCIAL_LINKS } from '@/lib/social'
import { solutionGroups } from '@/lib/solutions'

const social = [
  { href: SOCIAL_LINKS.linkedin, label: 'LinkedIn', Icon: FaLinkedinIn },
  { href: SOCIAL_LINKS.instagram, label: 'Instagram', Icon: FaInstagram },
  { href: SOCIAL_LINKS.whatsappBusiness, label: 'WhatsApp Business', Icon: FaWhatsapp },
]

// On phones every footer link is at least 40px tall (a comfortable thumb target); from md up it is a plain text line.
const linkClass =
  'inline-flex min-h-10 items-center text-sm text-fg-muted transition-colors duration-200 hover:text-fg md:min-h-0'
const headClass = 'text-xs font-semibold uppercase tracking-[0.14em] text-fg'

export default function Footer() {
  return (
    <footer className="relative border-t border-line bg-haze">
      {/* extra bottom padding on phones, and room beside the social icons, so the floating contact buttons never cover them */}
      <Container className="pb-28 pt-14 sm:pb-14 md:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <BrandLogo size="footer" link={false} />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-fg-muted">{SITE.tagline}</p>
            <a
              href={`mailto:${SITE.email}`}
              className="mt-5 inline-flex min-h-10 items-center text-sm font-medium text-violet-soft underline-offset-4 hover:text-fg hover:underline md:min-h-0"
            >
              {SITE.email}
            </a>
            <ul className="mt-1 space-y-0 text-sm md:mt-3 md:space-y-1.5">
              {CONTACT.phones.map((p) => (
                <li key={p.tel}>
                  <a href={telHref(p.tel)} className="inline-flex min-h-10 items-center text-fg-muted underline-offset-4 transition-colors hover:text-fg hover:underline md:min-h-0">
                    {p.display}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Footer" className="md:col-span-2">
            <h2 className={headClass}>Explore</h2>
            <ul className="mt-3 space-y-0 md:mt-4 md:space-y-2.5">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={linkClass}>
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <a href={SITE.quoteHref} className={linkClass}>
                  Pricing guide
                </a>
              </li>
            </ul>
          </nav>

          <nav aria-label="Services" className="md:col-span-3">
            <h2 className={headClass}>Services</h2>
            <ul className="mt-3 space-y-0 md:mt-4 md:space-y-2.5">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className={linkClass}>
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Solutions" className="md:col-span-3">
            <h2 className={headClass}>Solutions</h2>
            <ul className="mt-3 space-y-0 md:mt-4 md:space-y-2.5">
              {solutionGroups.map((g) => (
                <li key={g.slug}>
                  <Link href={`/solutions/${g.slug}`} className={linkClass}>
                    {g.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-5 border-t border-line pt-6 sm:flex-row sm:items-center sm:pr-[4.5rem]">
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-fg-muted">
            <span>
              © {new Date().getFullYear()} {SITE.legalName}
            </span>
            <a href="/sitemap.xml" className="inline-flex min-h-10 items-center underline-offset-4 transition-colors hover:text-fg hover:underline md:min-h-0">
              Sitemap
            </a>
          </p>
          <ul className="flex items-center gap-2.5">
            {social.map(({ href, label, Icon }) => (
              <li key={label}>
                <IconButton href={href} label={label}>
                  <Icon className="h-4 w-4" />
                </IconButton>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  )
}
