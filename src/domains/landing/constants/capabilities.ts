import { capabilitiesSchema } from '../schemas/content.schema'

export const capabilities = capabilitiesSchema.parse([
  {
    id: 'intelligent-interfaces',
    title: 'Intelligent Interfaces',
    description:
      'Interfaces that anticipate, adapt and respond — shaped by context rather than static flows.',
    icon: 'interface',
    highlights: ['Adaptive layouts', 'Contextual interactions', 'Natural-language surfaces'],
  },
  {
    id: 'modern-architecture',
    title: 'Modern Architecture',
    description:
      'Domain-driven, type-safe foundations with clear boundaries and predictable growth.',
    icon: 'architecture',
    highlights: ['Domain boundaries', 'Strict TypeScript', 'Runtime validation'],
  },
  {
    id: 'ai-driven-experiences',
    title: 'AI-Driven Experiences',
    description:
      'Thoughtful integration of machine intelligence — personalization, assistance and generation done with restraint.',
    icon: 'intelligence',
    highlights: ['Assistive workflows', 'Semantic search', 'Generative content'],
  },
  {
    id: 'performance-engineering',
    title: 'Performance Engineering',
    description:
      'Fast by construction: lean bundles, resilient caching and measured Core Web Vitals.',
    icon: 'performance',
    highlights: ['Core Web Vitals', 'Offline-first caching', 'Lean bundles'],
  },
  {
    id: 'design-systems',
    title: 'Design Systems',
    description:
      'Token-driven systems that keep every component coherent, accessible and effortless to evolve.',
    icon: 'design-system',
    highlights: ['Design tokens', 'Accessible components', 'Living documentation'],
  },
  {
    id: 'scalable-applications',
    title: 'Scalable Applications',
    description:
      'Products engineered to grow in features, teams and traffic without losing their shape.',
    icon: 'scale',
    highlights: ['Modular codebases', 'Automated pipelines', 'Observability'],
  },
])
