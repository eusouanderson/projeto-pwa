import { footerSchema } from '../schemas/content.schema'
import { SECTION_ID } from './section-ids'

export const footer = footerSchema.parse({
  tagline: 'Intelligent systems. Thoughtful architecture. Exceptional design.',
  columns: [
    {
      title: 'Explore',
      links: [
        { label: 'Philosophy', href: `#${SECTION_ID.philosophy}` },
        { label: 'Capabilities', href: `#${SECTION_ID.capabilities}` },
      ],
    },
    {
      title: 'Build',
      links: [
        { label: 'Technology', href: `#${SECTION_ID.technology}` },
        { label: 'Process', href: `#${SECTION_ID.process}` },
      ],
    },
  ],
})
