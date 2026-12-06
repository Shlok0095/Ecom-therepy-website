/** Full-screen story chapters on `/` — keep in sync with `HomePage` section `id`s. */
export const STORY_SECTIONS = [
  { id: 'story-hero', label: 'Intro', chapter: '00' },
  { id: 'story-philosophy', label: 'Philosophy', chapter: '01' },
  { id: 'story-capabilities', label: 'Capabilities', chapter: '02' },
  { id: 'story-work', label: 'Case files', chapter: '03' },
  { id: 'story-team', label: 'Studio', chapter: '04' },
  { id: 'story-proof', label: 'Proof', chapter: '05' },
  { id: 'story-contact', label: 'Start', chapter: '06' },
] as const

export type StorySectionId = (typeof STORY_SECTIONS)[number]['id']
