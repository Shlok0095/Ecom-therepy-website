'use client'

import { ImageOff } from 'lucide-react'
import Image from 'next/image'
import { useState, type CSSProperties } from 'react'

import { cn } from '@/lib/cn'
import { getImage, type ImageId } from '@/lib/images'

type SiteImageProps = {
  id: ImageId
  /** The `sizes` attribute: how wide the image renders at each breakpoint (drives which file the browser fetches). */
  sizes: string
  /** Above-the-fold images only: preloaded, and the first-load screen waits for them. Everything else lazy-loads. */
  priority?: boolean
  /** CSS aspect-ratio of the frame ("16 / 10"). Defaults to the photo's own ratio. Fixing it up front means no layout shift. */
  aspect?: string
  /** Where the photo is anchored when the frame crops it, as an `object-position` value. */
  position?: string
  /** Overrides the catalogue alt text. Pass "" for a purely decorative use. */
  alt?: string
  className?: string
  imgClassName?: string
  /** A soft bottom vignette so overlaid captions stay legible and the photo sits in the dark UI. */
  vignette?: boolean
  style?: CSSProperties
}

/**
 * The site's one photo component. A frame with a fixed aspect ratio (no layout shift), the optimised image inside
 * it via next/image (responsive sizes, AVIF/WebP, lazy by default), next/image's blur-up placeholder while it loads
 * (a shimmering tile behind it until even that paints), and a quiet fallback tile if the file ever fails, so a
 * broken image never breaks the page.
 */
export default function SiteImage({
  id,
  sizes,
  priority,
  aspect,
  position,
  alt,
  className,
  imgClassName,
  vignette = true,
  style,
}: SiteImageProps) {
  const asset = getImage(id)
  const [failed, setFailed] = useState(false)
  const label = alt ?? asset.alt

  return (
    <div
      className={cn('photo-skeleton relative isolate overflow-hidden', className)}
      style={{ aspectRatio: aspect ?? `${asset.width} / ${asset.height}`, ...style }}
    >
      {failed ? (
        <div role="img" aria-label={label} className="absolute inset-0 grid place-items-center bg-charcoal text-fg-dim">
          <ImageOff className="h-7 w-7" strokeWidth={1.4} aria-hidden />
        </div>
      ) : (
        <Image
          src={asset.src}
          alt={label}
          fill
          sizes={sizes}
          quality={80}
          priority={priority}
          {...(priority ? { 'data-critical': '' } : {})}
          placeholder="blur"
          blurDataURL={asset.blur}
          onError={() => setFailed(true)}
          className={cn('object-cover', imgClassName)}
          style={position ? { objectPosition: position } : undefined}
        />
      )}
      {vignette && !failed && (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgba(5,5,5,0.5)_100%)]"
        />
      )}
    </div>
  )
}
