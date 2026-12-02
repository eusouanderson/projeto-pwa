import { navigationSchema } from '../schemas/content.schema'
import { SECTION_ID } from './section-ids'

export const navigation = navigationSchema.parse({
  brand: 'INTELLIGENT',
  links: [
    { sectionId: SECTION_ID.philosophy, label: 'Philosophy' },
    { sectionId: SECTION_ID.capabilities, label: 'Capabilities' },
    { sectionId: SECTION_ID.technology, label: 'Technology' },
    { sectionId: SECTION_ID.process, label: 'Process' },
  ],
  cta: { label: 'Start a Project', href: `#${SECTION_ID.process}` },
})

/** Scroll distance (px) before the navigation gains its surface treatment. */
export const NAV_SCROLL_THRESHOLD = 24
