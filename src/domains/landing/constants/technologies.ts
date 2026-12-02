import { technologiesSchema } from '../schemas/content.schema'

export const technologies = technologiesSchema.parse([
  {
    id: 'vue',
    name: 'Vue.js',
    role: 'Reactive foundation',
    description:
      'Composition API and fine-grained reactivity for interfaces that stay expressive as they scale.',
    tags: ['Vue 3', 'Composition API', 'Vite'],
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    role: 'Type-safe core',
    description:
      'Strict types and runtime schemas make impossible states unrepresentable — from API to pixel.',
    tags: ['Strict mode', 'Zod', 'vue-tsc'],
  },
  {
    id: 'ai',
    name: 'AI',
    role: 'Applied intelligence',
    description:
      'Language models and semantic tooling woven into products where they genuinely improve outcomes.',
    tags: ['LLMs', 'Embeddings', 'Agents'],
  },
  {
    id: 'modern-css',
    name: 'Modern CSS',
    role: 'Expressive styling',
    description:
      'Custom properties, container queries and native animation deliver depth without runtime cost.',
    tags: ['Variables', 'Container queries', 'Grid'],
  },
  {
    id: 'progressive-web',
    name: 'Progressive Web',
    role: 'Resilient delivery',
    description:
      'Installable, offline-capable experiences with service workers and considered caching strategies.',
    tags: ['Service Worker', 'Manifest', 'Offline'],
  },
])
