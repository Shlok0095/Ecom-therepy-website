import { IMAGE_MANIFEST } from '@/lib/image-manifest'

/**
 * The site's photography catalogue.
 *
 * `image-manifest.ts` is generated (src, size, blur placeholder, alt text, credit); this file is the typed way to
 * read it. Every photo is a locally hosted, pre-optimised WebP under /public/images, so nothing depends on a
 * third-party image host at runtime. Credits and licences are listed in docs/image-credits.md.
 */
export type ImageId = keyof typeof IMAGE_MANIFEST

export interface ImageAsset {
  /** Public path of the optimised WebP. */
  src: string
  width: number
  height: number
  /** Tiny base64 WebP shown (blurred) while the full image loads. */
  blur: string
  /** Meaningful description for screen readers. */
  alt: string
  credit: { source: 'Pexels' | 'Unsplash'; photographer: string; url: string }
}

export const getImage = (id: ImageId): ImageAsset => IMAGE_MANIFEST[id] as ImageAsset

/** Every service has two photos: `1` is its main image, `2` a different one used lower on its page. */
export const serviceImageId = (slug: string, n: 1 | 2): ImageId => `service-${slug}-${n}` as ImageId

/** Every solution group has two photos: `1` is its main image, `2` a different one used lower on its page. */
export const solutionImageId = (slug: string, n: 1 | 2): ImageId => `solution-${slug}-${n}` as ImageId
