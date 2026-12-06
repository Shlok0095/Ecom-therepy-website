/** Home “chapter” scroll IDs — used by story chrome + scrollspy. */
export const storySections = [
  { id: 'story-hero', code: '00', title: 'Intro' },
  { id: 'story-philosophy', code: '01', title: 'Philosophy' },
  { id: 'story-capabilities', code: '02', title: 'Capabilities' },
  { id: 'story-work', code: '03', title: 'Case files' },
  { id: 'story-team', code: '04', title: 'Studio' },
  { id: 'story-proof', code: '05', title: 'Proof' },
  { id: 'story-contact', code: '06', title: 'Start' },
] as const

export type StorySectionId = (typeof storySections)[number]['id']
