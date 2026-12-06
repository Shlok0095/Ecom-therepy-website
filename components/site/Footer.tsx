import Link from 'next/link'
import { FaInstagram, FaLinkedinIn, FaWhatsapp } from 'react-icons/fa'

import BrandLogo from '@/components/BrandLogo'
import { IconButton } from '@/components/ui/Button'
import Container from '@/components/ui/Container'
import { services } from '@/lib/content'
import { NAV_LINKS, SITE } from '@/lib/site'
import { SOCIAL_LINKS } from '@/lib/social'

const social = [
  { href: SOCIAL_LINKS.linkedin, label: 'LinkedIn', Icon: FaLinkedinIn },
  { href: SOCIAL_LINKS.instagram, label: 'Instagram', Icon: FaInstagram },
  { href: SOCIAL_LINKS.whatsappBusiness, label: 'WhatsApp Business', Icon: FaWhatsapp },
]

const linkClass = 'text-sm text-fg-muted transition-colors duration-200 hover:text-fg'
const headClass = 'text-xs font-semibold uppercase tracking-[0.14em] text-fg'

export default function Footer() {
  return (
    <footer className="relative border-t border-line bg-midnight">
      <Container className="py-14 md:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <BrandLogo size="footer" link={false} />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-fg-muted">{SITE.tagline}</p>
            <a
              href={`mailto:${SITE.email}`}
              className="mt-5 inline-block text-sm font-medium text-violet-soft underline-offset-4 hover:text-fg hover:underline"
            >
              {SITE.email}
            </a>
          </div>

          <nav aria-label="Footer" className="md:col-span-3 md:col-start-7">
            <h2 className={headClass}>Explore</h2>
            <ul className="mt-4 space-y-2.5">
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
            <ul className="mt-4 space-y-2.5">
              {services.slice(0, 6).map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className={linkClass}>
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-5 border-t border-line pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-fg-dim">
            © {new Date().getFullYear()} {SITE.legalName}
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
