import { heroSchema } from '../schemas/content.schema'
import { SECTION_ID } from './section-ids'

export const hero = heroSchema.parse({
  eyebrow: 'Intelligent Web Development',
  headlineLead: 'Engineering the Future of the',
  headlineAccent: 'Web.',
  description:
    'Where intelligent systems, thoughtful architecture, and exceptional design converge to create the next generation of digital experiences.',
  primaryCta: { label: 'Explore Our Approach', href: `#${SECTION_ID.philosophy}` },
  secondaryCta: { label: 'Discover the Technology', href: `#${SECTION_ID.technology}` },
  stats: [
    { value: '100', label: 'Lighthouse-grade performance targets' },
    { value: 'AA', label: 'Accessibility as a baseline' },
    { value: '0', label: 'Compromises on craft' },
  ],
})
