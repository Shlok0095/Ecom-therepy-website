import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { memo } from 'react'

import SiteImage from '@/components/media/SiteImage'
import { IconTile } from '@/components/ui/Card'
import ServiceIcon from '@/components/ui/ServiceIcon'
import type { ServiceItem } from '@/lib/content'
import { serviceImageId } from '@/lib/images'
import { startingPriceLabel } from '@/lib/pricing'
import { getServiceDetails } from '@/lib/service-details'

type Props = {
  service: ServiceItem
  /** The centre card: its link is the only focusable one. */
  active: boolean
  /** Render the preview only for cards near the centre; the rest keep a same-size placeholder. */
  mounted: boolean
}

/**
 * One coverflow card. Every card has the same structure and the same box, so the carousel never reflows:
 * the service's photograph (in its real colours) with the category on it, then icon and name, a short
 * description and a Learn more link.
 * (Memoised: it re-renders only when it becomes, or stops being, the centre card.)
 */
function ServiceCoverCard({ service, active, mounted }: Props) {
  const category = getServiceDetails(service.slug)?.category
  const price = startingPriceLabel(service.slug)

  return (
    <article className="flex h-full flex-col rounded-[inherit] border border-line bg-gradient-to-b from-slate to-charcoal p-2.5 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.28),0_1px_2px_rgba(0,0,0,0.05)] sm:p-3">
      <div className="relative overflow-hidden rounded-[1.05rem] border border-line sm:rounded-[1.2rem]">
        {mounted ? (
          <SiteImage
            id={serviceImageId(service.slug, 1)}
            alt=""
            aspect="960 / 600"
            sizes="(min-width: 1024px) 520px, (min-width: 640px) 60vw, 80vw"
            vignette={false}
          />
        ) : (
          <div className="bg-midnight" style={{ aspectRatio: '960 / 600' }} aria-hidden />
        )}
        {category && (
          <span className="absolute bottom-2 left-2 rounded-full border border-line bg-white/90 px-2 py-[3px] text-[0.55rem] font-semibold uppercase tracking-[0.12em] text-fg sm:bottom-2.5 sm:left-2.5 sm:px-2.5 sm:py-1 sm:text-[0.62rem]">
            {category}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col px-1.5 pb-1.5 pt-4 sm:px-2 sm:pt-5">
        <div className="flex items-center gap-3">
          <IconTile className="h-9 w-9 rounded-lg sm:h-10 sm:w-10 sm:rounded-xl">
            <ServiceIcon slug={service.slug} />
          </IconTile>
          <h3 className="text-balance text-[1.05rem] font-semibold leading-snug text-fg sm:text-[1.3rem]">{service.title}</h3>
        </div>
        <p className="mt-3 line-clamp-3 text-pretty text-[0.84rem] leading-relaxed text-fg-muted sm:text-[0.92rem]">
          {service.short}
        </p>
        <div className="mt-auto flex items-end justify-between gap-3 pt-4">
          <Link
            href={`/services/${service.slug}`}
            tabIndex={active ? undefined : -1}
            className="group/more inline-flex items-center gap-2 rounded-full border border-line-strong bg-white px-4 py-2 text-sm font-medium text-fg transition-colors duration-200 hover:border-line-hover hover:bg-ash focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-soft"
          >
            Learn more
            <span className="sr-only">about {service.title}</span>
            <ArrowRight
              className="h-4 w-4 text-violet-soft transition-transform duration-200 group-hover/more:translate-x-0.5"
              aria-hidden
            />
          </Link>
          {price && (
            <p className="text-right leading-none">
              <span className="block text-[0.58rem] font-medium uppercase tracking-[0.12em] text-fg-muted sm:text-[0.62rem]">From</span>
              <span data-testid="card-price" className="mt-1 block text-[0.95rem] font-semibold tabular-nums text-fg sm:text-[1.05rem]">
                {price}
              </span>
            </p>
          )}
        </div>
      </div>
    </article>
  )
}

export default memo(ServiceCoverCard)
