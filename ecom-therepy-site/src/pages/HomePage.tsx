import { motion } from 'framer-motion'
import { ArrowRight, ChevronDown } from 'lucide-react'
import { lazy, Suspense, useEffect, useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import Lenis from 'lenis'
import { SectionRail } from '../components/story/SectionRail'
import { StoryButton } from '../components/story/StoryButton'
import { ServiceIcon } from '../components/ServiceIcon'
import { brand, caseStudies, marqueeBrands, services, stats, team, testimonials, values } from '../data/content'
import { STORY_SECTIONS } from '../data/story-sections'
import { useStorySectionIndex } from '../providers/StorySectionIndexProvider'
import { gsap, registerGsap, ScrollTrigger } from '../lib/gsap'
import { useLenis } from '../providers/LenisProvider'
import { useStoryMotion } from '../providers/StoryMotionProvider'

const StoryScrollField = lazy(() =>
  import('../components/three/StoryScrollField').then((m) => ({ default: m.StoryScrollField }))
)

const heroLines = ['The clear path', 'to platforms', 'that ship.']

export function HomePage() {
  const rootRef = useRef<HTMLDivElement>(null)
  const scrollProgressRef = useRef(0)
  const lenis = useLenis()
  const sectionIndex = useStorySectionIndex()
  const sectionIndexRef = useRef(0)
  const { effectiveReduced } = useStoryMotion()
  const leadQuote = testimonials[0]

  useEffect(() => {
    document.title = 'ecom therepy | IT Consulting & Engineering Services'
  }, [])

  useEffect(() => {
    const syncFromLenis = (instance: Lenis) => {
      scrollProgressRef.current = instance.progress
    }
    if (lenis) {
      lenis.on('scroll', syncFromLenis)
      syncFromLenis(lenis)
      return () => {
        lenis.off('scroll', syncFromLenis)
      }
    }
    const onNativeScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      scrollProgressRef.current = max > 1 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
    }
    window.addEventListener('scroll', onNativeScroll, { passive: true })
    onNativeScroll()
    return () => window.removeEventListener('scroll', onNativeScroll)
  }, [lenis])

  useEffect(() => {
    sectionIndexRef.current = sectionIndex
  }, [sectionIndex])

  useLayoutEffect(() => {
    registerGsap()
    const root = rootRef.current
    if (!root || effectiveReduced) return

    const ctx = gsap.context(() => {
      /* block-level reveals — single batched ScrollTrigger (one observer, N elements) */
      ScrollTrigger.batch('[data-story-reveal]', {
        start: 'top 90%',
        onEnter: (batch) =>
          gsap.fromTo(
            batch,
            { y: 40, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.82, ease: 'power3.out', stagger: 0.04 },
          ),
        onLeaveBack: (batch) =>
          gsap.to(batch, { y: 40, opacity: 0, duration: 0.4, ease: 'power2.in', stagger: 0.02 }),
      })

      /* headline word reveals — clip-from-below (hashgraphvc style) */
      gsap.utils.toArray<HTMLElement>('[data-story-line]').forEach((block) => {
        const parts = gsap.utils.toArray<HTMLElement>(block.querySelectorAll('[data-story-word]'))
        if (!parts.length) return
        gsap.fromTo(
          parts,
          { yPercent: 110, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.78,
            stagger: 0.055,
            ease: 'power4.out',
            scrollTrigger: {
              trigger: block,
              start: 'top 88%',
              toggleActions: 'play none none reverse',
            },
          },
        )
      })
    }, root)

    return () => {
      ctx.revert()
    }
  }, [effectiveReduced])

  useLayoutEffect(() => {
    if (!effectiveReduced) ScrollTrigger.refresh()
  }, [effectiveReduced])

  function goSection(i: number) {
    const id = STORY_SECTIONS[i]?.id
    const el = id ? document.getElementById(id) : null
    if (!el) return
    if (lenis) lenis.scrollTo(el, { offset: -8, duration: 0.72 })
    else el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const heroMotion = !effectiveReduced

  return (
    <div ref={rootRef} className="relative text-neutral-100">
      {/* Subtle film grain */}
      <div className="pointer-events-none fixed inset-0 z-[1] opacity-[0.022] story-grain" aria-hidden />
      {/* Bottom fade */}
      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-[2] h-[38vh] bg-gradient-to-t from-[#020306] via-[#020306]/70 to-transparent" aria-hidden />
      {/* Edge vignette */}
      <div className="pointer-events-none fixed inset-0 z-[2] story-vignette" aria-hidden />

      <Suspense fallback={null}>
        <StoryScrollField
          paused={effectiveReduced}
          scrollProgressRef={scrollProgressRef}
          sectionIndexRef={sectionIndexRef}
        />
      </Suspense>

      <section
        id="story-hero"
        className="relative z-10 flex min-h-[100svh] flex-col justify-end px-6 pb-28 pt-32 sm:px-10 lg:px-16 lg:pb-36"
      >
        <div className="relative z-10 mx-auto w-full max-w-6xl">
          <motion.p
            className="text-[11px] font-bold uppercase tracking-[0.45em] text-neutral-500"
            initial={heroMotion ? { opacity: 0, y: 12 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            {brand.tagline}
          </motion.p>
          <h1 className="mt-8 font-display text-[clamp(2.4rem,7vw,5.5rem)] font-semibold leading-[0.98] tracking-tight text-white">
            {heroLines.map((line, i) => (
              <motion.span
                key={line}
                className="block overflow-hidden"
                initial={heroMotion ? { opacity: 0 } : false}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.08 + i * 0.1, duration: 0.01 }}
              >
                <motion.span
                  className="block"
                  initial={heroMotion ? { y: '115%', rotate: 2 } : false}
                  animate={{ y: 0, rotate: 0 }}
                  transition={{ delay: 0.12 + i * 0.11, duration: 1, ease: [0.14, 1, 0.34, 1] }}
                >
                  {line}
                </motion.span>
              </motion.span>
            ))}
          </h1>
          <motion.p
            className="mt-10 max-w-xl text-base leading-relaxed text-neutral-400 sm:text-lg"
            initial={heroMotion ? { opacity: 0, y: 16 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          >
            {brand.name} architects secure platforms, cloud-native estates, and applied AI — from discovery to production
            telemetry. Motion without chaos.
          </motion.p>
          <motion.div
            className="mt-12 flex flex-wrap items-center gap-4"
            initial={heroMotion ? { opacity: 0, y: 14 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.72, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          >
            <StoryButton onClick={() => goSection(1)}>Read manifesto</StoryButton>
            <StoryButton to="/contact" variant="ghost">
              Book a call
            </StoryButton>
          </motion.div>
        </div>

        <motion.button
          type="button"
          aria-label="Scroll to next section"
          className="absolute bottom-10 left-1/2 z-20 -translate-x-1/2 text-neutral-500 md:bottom-14"
          animate={effectiveReduced ? undefined : { y: [0, 8, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          onClick={() => goSection(1)}
          data-cursor="pointer"
        >
          <ChevronDown className="h-7 w-7" strokeWidth={1.2} />
        </motion.button>
      </section>

      <section id="story-philosophy" className="relative z-10 flex min-h-[100svh] flex-col justify-center px-6 py-24 sm:px-10 lg:px-16">
        <div className="mx-auto grid w-full max-w-6xl gap-16 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-end">
          <div>
            <p data-story-reveal className="text-[11px] font-bold uppercase tracking-[0.4em] text-[#a8b8cf]">
              //01 Philosophy
            </p>
            <div data-story-line className="mt-6 font-display text-[clamp(2rem,5vw,3.75rem)] font-semibold leading-[1.05] text-white">
              <span className="block">
                <span data-story-word>Conviction</span>{' '}
                <span data-story-word>in</span>{' '}
                <span data-story-word>every</span>{' '}
                <span data-story-word>release.</span>
              </span>
            </div>
            <p data-story-reveal className="mt-10 max-w-2xl text-lg leading-relaxed text-neutral-400">
              We treat reliability, security, and clarity as product requirements — not late-stage surprises. Your roadmap
              should read like a narrative stakeholders trust and engineers can execute without heroics.
            </p>
          </div>
          <ul className="space-y-6">
            {values.map((v) => (
              <li key={v.title} data-story-reveal className="border-l border-white/15 pl-6">
                <p className="font-display text-xl text-white">{v.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-neutral-500">{v.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="relative z-10 border-y border-white/[0.06] bg-black/60 py-8">
        <div className="flex w-max animate-marquee gap-24 pr-24">
          {[...marqueeBrands, ...marqueeBrands].map((b, i) => (
            <span key={`${b}-${i}`} className="whitespace-nowrap font-display text-lg text-neutral-600">
              {b}
            </span>
          ))}
        </div>
      </div>

      <section id="story-capabilities" className="relative z-10 flex min-h-[100svh] flex-col justify-center px-6 py-24 sm:px-10 lg:px-16">
        <div className="mx-auto w-full max-w-6xl">
          <p data-story-reveal className="text-[11px] font-bold uppercase tracking-[0.4em] text-[#a8b8cf]">
            //02 Capabilities
          </p>
          <div data-story-line className="mt-6 max-w-3xl font-display text-[clamp(2rem,5vw,3.5rem)] font-semibold leading-[1.06] text-white">
            <span className="block">
              <span data-story-word>Six</span> <span data-story-word>disciplines.</span>
            </span>
            <span className="mt-1 block text-neutral-400">
              <span data-story-word>One</span> <span data-story-word>delivery</span> <span data-story-word>system.</span>
            </span>
          </div>
          <p data-story-reveal className="mt-8 max-w-2xl text-neutral-400">
            Strategy, build, secure, ship, observe, improve — orchestrated so squads stay aligned from boardroom to
            production.
          </p>

          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {services.slice(0, 3).map((s) => (
              <article
                key={s.id}
                data-story-reveal
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-8 transition duration-500 hover:border-[#a8b8cf]/35 hover:bg-white/[0.05]"
              >
                <div className="flex items-center justify-between gap-4">
                  <ServiceIcon service={s} />
                  <ArrowRight className="h-4 w-4 -translate-x-1 text-neutral-600 opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100" strokeWidth={1.5} />
                </div>
                <h3 className="mt-6 font-display text-xl text-white">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-neutral-500">{s.description}</p>
              </article>
            ))}
          </div>
          <div data-story-reveal className="mt-12 flex flex-wrap gap-4">
            <StoryButton to="/services">Explore all services</StoryButton>
            <StoryButton to="/portfolio" variant="ghost">
              View case studies
            </StoryButton>
          </div>
        </div>
      </section>

      <section id="story-work" className="relative z-10 flex min-h-[100svh] flex-col justify-center px-6 py-24 sm:px-10 lg:px-16">
        <div className="mx-auto w-full max-w-6xl">
          <p data-story-reveal className="text-[11px] font-bold uppercase tracking-[0.4em] text-[#a8b8cf]">
            //03 Case files
          </p>
          <div data-story-line className="mt-6 font-display text-[clamp(2rem,5vw,3.5rem)] font-semibold leading-tight text-white">
            <span className="block">
              <span data-story-word>Proof</span> <span data-story-word>in</span> <span data-story-word>production.</span>
            </span>
          </div>
          <div className="mt-16 grid gap-10 lg:grid-cols-2">
            {caseStudies.slice(0, 2).map((c) => (
              <Link
                key={c.id}
                to="/portfolio"
                data-story-reveal
                data-cursor="pointer"
                className="group block overflow-hidden rounded-2xl border border-white/10 bg-neutral-950/40 transition hover:border-[#a8b8cf]/40"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={c.image}
                    alt=""
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.03] img-duotone"
                    loading="lazy"
                  />
                </div>
                <div className="space-y-3 p-8">
                  <div className="flex flex-wrap gap-2 text-[10px] font-bold uppercase tracking-[0.25em] text-neutral-500">
                    <span>{c.category}</span>
                    <span className="text-neutral-700">/</span>
                    <span>{c.tag}</span>
                  </div>
                  <h3 className="font-display text-2xl text-white">{c.title}</h3>
                  <p className="text-sm text-neutral-400">{c.headline}</p>
                  <p className="text-sm font-medium text-neutral-300">{c.result}</p>
                  <span className="inline-flex items-center gap-2 pt-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#a8b8cf]">
                    Open dossier <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="story-team" className="relative z-10 flex min-h-[100svh] flex-col justify-center px-6 py-24 sm:px-10 lg:px-16">
        <div className="mx-auto w-full max-w-6xl">
          <p data-story-reveal className="text-[11px] font-bold uppercase tracking-[0.4em] text-[#a8b8cf]">
            //04 Studio
          </p>
          <div data-story-line className="mt-6 max-w-3xl font-display text-[clamp(2rem,5vw,3.25rem)] font-semibold leading-tight text-white">
            <span className="block">
              <span data-story-word>People</span> <span data-story-word>you</span> <span data-story-word>can</span>{' '}
              <span data-story-word>build</span> <span data-story-word>with.</span>
            </span>
          </div>
          <p data-story-reveal className="mt-8 max-w-2xl text-neutral-400">
            Operators, architects, and leads — forged in regulated, high-scale environments. No tourists.
          </p>
          <div className="mt-14 flex gap-5 overflow-x-auto pb-4 pt-2 [scrollbar-width:thin] snap-x snap-mandatory">
            {team.map((p) => (
              <article
                key={p.id}
                data-story-reveal
                className="w-[min(78vw,260px)] shrink-0 snap-center overflow-hidden rounded-2xl border border-white/10 bg-black/40"
              >
                <div className="aspect-square overflow-hidden">
                  <img src={p.img} alt="" className="h-full w-full object-cover img-duotone" loading="lazy" />
                </div>
                <div className="p-5">
                  <p className="font-display text-lg text-white">{p.name}</p>
                  <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.22em] text-neutral-500">{p.role}</p>
                  <p className="mt-3 text-sm leading-relaxed text-neutral-500">{p.bio}</p>
                </div>
              </article>
            ))}
          </div>
          <div data-story-reveal className="mt-10">
            <StoryButton to="/about">Read the studio page</StoryButton>
          </div>
        </div>
      </section>

      <section id="story-proof" className="relative z-10 flex min-h-[100svh] flex-col justify-center px-6 py-24 sm:px-10 lg:px-16">
        <div className="mx-auto w-full max-w-5xl text-center">
          <p data-story-reveal className="text-[11px] font-bold uppercase tracking-[0.4em] text-[#a8b8cf]">
            //05 Proof
          </p>
          <div data-story-line className="mt-6 font-display text-[clamp(2rem,4.5vw,3rem)] font-semibold leading-tight text-white">
            <span className="block">
              <span data-story-word>What</span> <span data-story-word>shipping</span> <span data-story-word>feels</span>{' '}
              <span data-story-word>like.</span>
            </span>
          </div>
          {leadQuote && (
            <>
              <blockquote data-story-reveal className="mx-auto mt-12 max-w-3xl text-xl leading-relaxed text-neutral-300 sm:text-2xl">
                “{leadQuote.quote}”
              </blockquote>
              <div data-story-reveal className="mt-8 text-sm text-neutral-500">
                <span className="font-semibold text-white">{leadQuote.name}</span>
                <span className="mx-2 text-neutral-700">·</span>
                {leadQuote.role}, {leadQuote.company}
              </div>
            </>
          )}
          <div className="mx-auto mt-16 grid max-w-3xl grid-cols-3 gap-6 border-t border-white/10 pt-12">
            {stats.map((s) => (
              <div key={s.label} data-story-reveal>
                <p className="font-display text-3xl text-white sm:text-4xl">
                  {s.value}
                  {s.suffix}
                </p>
                <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.28em] text-neutral-600">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="story-contact" className="relative z-10 flex min-h-[100svh] flex-col justify-center px-6 py-28 sm:px-10 lg:px-16">
        <div className="mx-auto w-full max-w-4xl text-center">
          <p data-story-reveal className="text-[11px] font-bold uppercase tracking-[0.4em] text-[#a8b8cf]">
            //06 Start
          </p>
          <div data-story-line className="mt-6 font-display text-[clamp(2.2rem,5vw,3.75rem)] font-semibold leading-[1.05] text-white">
            <span className="block">
              <span data-story-word>Bring</span> <span data-story-word>the</span> <span data-story-word>hard</span>{' '}
              <span data-story-word>problem.</span>
            </span>
          </div>
          <p data-story-reveal className="mx-auto mt-8 max-w-2xl text-lg text-neutral-400">
            Messy roadmaps, fragile systems, or a blank slate — we translate it into a programme your team can execute
            with confidence.
          </p>
          <div data-story-reveal className="mt-12 flex flex-wrap justify-center gap-4">
            <StoryButton to="/contact">Start a project</StoryButton>
            <StoryButton to="/services" variant="ghost">
              Capability map
            </StoryButton>
          </div>
          <div data-story-reveal className="mt-20 flex flex-wrap justify-center gap-x-10 gap-y-4 border-t border-white/10 pt-12 text-sm text-neutral-500">
            <Link to="/services" className="transition hover:text-white">
              Services
            </Link>
            <Link to="/portfolio" className="transition hover:text-white">
              Case studies
            </Link>
            <Link to="/about" className="transition hover:text-white">
              Studio
            </Link>
            <a href="mailto:hello@ecomtherepy.example" className="transition hover:text-white">
              hello@ecomtherepy.example
            </a>
          </div>
          <p data-story-reveal className="mt-10 text-xs text-neutral-600">
            © {new Date().getFullYear()} {brand.name}. Crafted as an editorial experience.
          </p>
        </div>
      </section>

      <SectionRail
        index={sectionIndex}
        onPrev={() => goSection(Math.max(0, sectionIndex - 1))}
        onNext={() => goSection(Math.min(STORY_SECTIONS.length - 1, sectionIndex + 1))}
      />
    </div>
  )
}
