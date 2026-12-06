'use client'

import { ChevronLeft, ChevronRight } from 'lucide-react'

import DepthCarousel, { type DepthCarouselApi } from '@/components/reactbits/DepthCarousel'
import Reveal from '@/components/ui/Reveal'
import { cn } from '@/lib/cn'
import { services } from '@/lib/content'

import ServiceCoverCard from './ServiceCoverCard'

/** Round, dark, hairline-bordered arrow. Sits on the carousel's own left and right edges. */
function Arrow({ dir, onClick }: { dir: 'prev' | 'next'; onClick: () => void }) {
  const Icon = dir === 'prev' ? ChevronLeft : ChevronRight
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={dir === 'prev' ? 'Previous service' : 'Next service'}
      className={cn(
        'absolute top-1/2 z-[200] grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full border border-white/[0.14] bg-midnight/70 text-fg shadow-[0_10px_24px_-10px_rgba(0,0,0,0.8)] transition-[background-color,border-color,transform] duration-200 hover:border-violet-soft/50 hover:bg-slate active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-soft motion-reduce:transition-none sm:h-11 sm:w-11',
        dir === 'prev' ? 'left-1 sm:left-5 lg:left-9' : 'right-1 sm:right-5 lg:right-9'
      )}
    >
      <Icon className="h-[18px] w-[18px] sm:h-5 sm:w-5" strokeWidth={1.75} aria-hidden />
    </button>
  )
}

function Dots({ api }: { api: DepthCarouselApi }) {
  return (
    <ul className="mt-2 flex items-center justify-center gap-0.5" aria-label="Choose a service">
      {services.map((s, i) => (
        <li key={s.slug}>
          <button
            type="button"
            onClick={() => api.goTo(i)}
            aria-label={`Show ${s.title}`}
            aria-current={i === api.active ? 'true' : undefined}
            className="group grid h-6 place-items-center px-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-violet-soft focus-visible:rounded-full"
          >
            <span
              className={cn(
                'block h-1.5 rounded-full transition-[width,background-color] duration-300 motion-reduce:transition-none',
                i === api.active ? 'w-6 bg-violet-soft' : 'w-1.5 bg-white/25 group-hover:bg-white/45'
              )}
            />
          </button>
        </li>
      ))}
    </ul>
  )
}

/**
 * The Services page's main presentation: a 3D coverflow of all nine services. One large card in the centre, the
 * previous and next services smaller and angled either side. It moves on its own (about every 4.5s, looping) and
 * can be driven with the edge arrows, the dots, the keyboard (left / right arrow keys) or a swipe.
 */
export default function ServicesCoverflow() {
  return (
    <section aria-labelledby="coverflow-heading" className="relative overflow-x-clip bg-midnight pb-12 pt-6 md:pb-16 md:pt-8">
      <h2 id="coverflow-heading" className="sr-only">
        Our nine services
      </h2>

      {/* one soft violet light behind the centre card */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[44%] h-[34rem] w-[min(90rem,140vw)] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(closest-side,rgba(118,88,232,0.2),rgba(67,217,232,0.05)_55%,transparent)]"
      />

      <Reveal distance={28} duration={0.9} trigger="mount">
        <DepthCarousel
          items={services}
          ariaLabel="Services"
          getLabel={(s) => s.title}
          autoplay
          autoplayDelay={4500}
          className="mx-auto max-w-[1600px]"
          stageClassName="py-10 md:py-12"
          cardClassName="w-[min(80vw,340px)] rounded-[1.5rem] sm:w-[min(58vw,440px)] sm:rounded-[1.75rem] lg:w-[min(44vw,520px)]"
          renderItem={(s, _i, { active, mounted }) => <ServiceCoverCard service={s} active={active} mounted={mounted} />}
          controls={(api) => (
            <>
              <Arrow dir="prev" onClick={api.prev} />
              <Arrow dir="next" onClick={api.next} />
            </>
          )}
          footer={(api) => <Dots api={api} />}
        />
      </Reveal>
    </section>
  )
}
