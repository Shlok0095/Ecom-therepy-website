import { motion, useScroll, useTransform } from 'framer-motion'
import { Github, Linkedin, Mail, Twitter } from 'lucide-react'
import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { brand } from '../data/content'
import { Magnetic } from './Magnetic'

const links = [
  { to: '/services', label: 'Services' },
  { to: '/about', label: 'About' },
  { to: '/portfolio', label: 'Case Studies' },
  { to: '/contact', label: 'Contact' },
]

export function Footer() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const ghostY = useTransform(scrollYProgress, [0, 1], [80, -120])
  const ghostOpacity = useTransform(scrollYProgress, [0, 0.35, 1], [0.04, 0.09, 0.06])

  return (
    <footer ref={ref} className="relative overflow-hidden border-t border-white/10 bg-black">
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-6 select-none text-center font-display text-[clamp(3.5rem,14vw,12rem)] font-semibold uppercase leading-none text-white/[0.04]"
        style={{ y: ghostY, opacity: ghostOpacity }}
      >
        {brand.name}
      </motion.div>

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <p className="font-display text-2xl font-semibold text-white">{brand.name}</p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-neutral-500">{brand.tagline} — architecture, platforms, and secure delivery.</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-neutral-600">Explore</p>
            <ul className="mt-5 space-y-3">
              {links.map((l) => (
                <li key={l.to}>
                  <Magnetic strength={0.18} className="inline-flex">
                    <Link to={l.to} data-cursor="pointer" className="text-neutral-400 transition hover:text-white">
                      {l.label}
                    </Link>
                  </Magnetic>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-neutral-600">Connect</p>
            <div className="mt-5 flex gap-3">
              {[
                { href: 'https://linkedin.com', Icon: Linkedin, label: 'LinkedIn' },
                { href: 'https://twitter.com', Icon: Twitter, label: 'Twitter' },
                { href: 'https://github.com', Icon: Github, label: 'GitHub' },
                { href: 'mailto:hello@ecomtherepy.example', Icon: Mail, label: 'Email' },
              ].map(({ href, Icon, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noreferrer' : undefined}
                  aria-label={label}
                  data-cursor="pointer"
                  className="rounded-xl border border-white/10 p-2.5 text-neutral-500"
                  whileHover={{ rotateX: 14, rotateY: -14, scale: 1.06, borderColor: 'rgba(255,255,255,0.35)', color: '#fafafa' }}
                  transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  <Icon className="h-5 w-5" strokeWidth={1.35} />
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        <div className="relative mt-14">
          <motion.div
            aria-hidden
            className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent"
            animate={{ opacity: [0.35, 0.75, 0.35] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          />
          <p className="pt-8 text-center text-xs text-neutral-600">
            © {new Date().getFullYear()} {brand.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
