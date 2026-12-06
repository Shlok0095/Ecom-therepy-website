import Container from '@/components/ui/Container'

/**
 * Shown between routes while a page's data is on its way (the site's pages are mostly static, so this is rarely
 * visible). It holds the same footprint as a page header, so nothing jumps when the real page arrives.
 */
export default function Loading() {
  return (
    <div role="status" aria-live="polite" className="min-h-[70vh] pt-40 md:pt-48">
      <span className="sr-only">Loading page</span>
      <Container>
        <div aria-hidden className="space-y-5">
          <div className="photo-skeleton h-3 w-28 rounded-full" />
          <div className="photo-skeleton h-11 w-full max-w-xl rounded-xl" />
          <div className="photo-skeleton h-4 w-full max-w-md rounded-full" />
        </div>
      </Container>
    </div>
  )
}
