import { philosophySchema } from '../schemas/content.schema'

export const philosophy = philosophySchema.parse({
  eyebrow: '01 — Philosophy',
  headlineLead: 'Beyond Code.',
  headlineAccent: 'Beyond Convention.',
  statement:
    'Intelligent web development is not about adding intelligence to a website. It is about building systems that understand intent, adapt to context, and stay elegantly simple underneath.',
  principles: [
    {
      title: 'Architecture is the interface',
      description:
        'Every pixel a user sees is the consequence of a decision made in the structure beneath it. We design both with equal obsession.',
    },
    {
      title: 'Intelligence in service of clarity',
      description:
        'AI earns its place only when it removes friction. We integrate it where it makes experiences calmer, faster, and more human.',
    },
    {
      title: 'Performance is a design material',
      description:
        'Speed shapes perception. We treat milliseconds, bytes and frames as part of the craft, not an afterthought.',
    },
    {
      title: 'Precision over decoration',
      description:
        'Nothing exists without purpose. Constraint, rhythm and restraint create products that feel inevitable.',
    },
  ],
})
