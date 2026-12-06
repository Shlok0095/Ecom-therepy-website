import { motion } from 'framer-motion'
import { ChevronDown, ChevronLeft, ChevronRight, ChevronUp } from 'lucide-react'
import { STORY_SECTIONS } from '../../data/story-sections'
import { useStoryMotion } from '../../providers/StoryMotionProvider'

type Props = {
  index: number
  onPrev: () => void
  onNext: () => void
}

export function SectionRail({ index, onPrev, onNext }: Props) {
  const { effectiveReduced } = useStoryMotion()
  const total = STORY_SECTIONS.length
  const cur = STORY_SECTIONS[index]
  const atStart = index <= 0
  const atEnd = index >= total - 1

  return (
    <div className="pointer-events-none fixed bottom-8 left-1/2 z-40 flex -translate-x-1/2 flex-col items-center gap-3 md:bottom-12 md:left-auto md:right-8 md:translate-x-0 lg:right-14">
      <div className="pointer-events-auto flex flex-col items-center gap-1 rounded-full border border-white/10 bg-black/50 p-1.5 shadow-card backdrop-blur-xl md:flex-row md:rounded-2xl md:p-2">
        <motion.button
          type="button"
          aria-label="Previous section"
          disabled={atStart}
          onClick={onPrev}
          className="flex h-11 w-11 items-center justify-center rounded-full text-neutral-300 transition hover:text-white disabled:pointer-events-none disabled:opacity-25"
          whileHover={effectiveReduced ? undefined : { scale: 1.06 }}
          whileTap={effectiveReduced ? undefined : { scale: 0.94 }}
        >
          <ChevronUp className="h-5 w-5 md:hidden" strokeWidth={1.25} />
          <ChevronLeft className="hidden h-5 w-5 md:block" strokeWidth={1.25} />
        </motion.button>
        <div className="hidden h-8 w-px bg-white/10 md:block" />
        <motion.button
          type="button"
          aria-label="Next section"
          disabled={atEnd}
          onClick={onNext}
          className="flex h-11 w-11 items-center justify-center rounded-full text-neutral-300 transition hover:text-white disabled:pointer-events-none disabled:opacity-25"
          whileHover={effectiveReduced ? undefined : { scale: 1.06 }}
          whileTap={effectiveReduced ? undefined : { scale: 0.94 }}
        >
          <ChevronDown className="h-5 w-5 md:hidden" strokeWidth={1.25} />
          <ChevronRight className="hidden h-5 w-5 md:block" strokeWidth={1.25} />
        </motion.button>
      </div>
      {cur && (
        <p className="pointer-events-none text-center text-[10px] font-semibold uppercase tracking-[0.4em] text-neutral-500">
          //{cur.chapter} {cur.label}
        </p>
      )}
    </div>
  )
}
