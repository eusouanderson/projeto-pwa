/** Anchor ids shared by sections, navigation and scroll-spy. */
export const SECTION_ID = {
  hero: 'top',
  philosophy: 'philosophy',
  capabilities: 'capabilities',
  technology: 'technology',
  process: 'process',
} as const

export type SectionId = (typeof SECTION_ID)[keyof typeof SECTION_ID]
