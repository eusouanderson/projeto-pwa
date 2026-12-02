/** Anchor ids shared by sections, navigation, scroll-spy and the command palette. */
export const SECTION_ID = {
  hero: 'top',
  philosophy: 'philosophy',
  capabilities: 'capabilities',
  technology: 'technology',
  process: 'process',
  faq: 'faq',
} as const

export type SectionId = (typeof SECTION_ID)[keyof typeof SECTION_ID]
