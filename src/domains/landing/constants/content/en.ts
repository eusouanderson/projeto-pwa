import type { LandingContent } from '../../types/content'
import { SECTION_ID } from '../section-ids'

export const contentEn: LandingContent = {
  meta: {
    title: 'Intelligent Web Development — Engineering the Future of the Web',
    description:
      'Where intelligent systems, thoughtful architecture, and exceptional design converge to create the next generation of digital experiences.',
  },
  ui: {
    skipLink: 'Skip to content',
    languageLabel: 'Language',
    primaryNav: 'Primary',
    mobileNav: 'Mobile',
    footerNav: 'Footer',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    backToTop: 'INTELLIGENT — back to top',
    scrollHint: 'Scroll to content',
    offline: "You're offline — viewing the cached experience.",
    updateAvailable: 'A new version is available.',
    offlineReady: 'Ready to work offline.',
    update: 'Update',
    dismiss: 'Dismiss',
    copy: 'Copy',
    copied: 'Copied',
  },
  palette: {
    trigger: 'Jump to…',
    title: 'Command palette',
    placeholder: 'Search sections or change language…',
    empty: 'No results found.',
    navigateHeading: 'Navigate',
    languageHeading: 'Language',
  },
  navigation: {
    brand: 'INTELLIGENT',
    links: [
      { sectionId: SECTION_ID.philosophy, label: 'Philosophy' },
      { sectionId: SECTION_ID.capabilities, label: 'Capabilities' },
      { sectionId: SECTION_ID.technology, label: 'Technology' },
      { sectionId: SECTION_ID.process, label: 'Process' },
      { sectionId: SECTION_ID.faq, label: 'FAQ' },
    ],
    cta: { label: 'Start a Project', href: `#${SECTION_ID.process}` },
  },
  hero: {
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
  },
  philosophy: {
    eyebrow: '01 — Philosophy',
    headlineLead: 'Beyond Code.',
    headlineAccent: 'Beyond Convention.',
    statement:
      'Intelligent web development is not about adding intelligence to a website. It is about building systems that understand intent, adapt to context, and stay elegantly simple underneath.',
    statementCite: 'Our manifesto',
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
  },
  capabilities: {
    heading: {
      eyebrow: '02 — Capabilities',
      lead: 'Built for what',
      accent: ' comes next.',
      description:
        'Six disciplines, one standard of excellence. Each engineered to strengthen the others.',
    },
    items: [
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
    ],
  },
  technology: {
    heading: {
      eyebrow: '03 — Technology',
      lead: 'The ecosystem',
      accent: ' behind the craft.',
      description:
        'A deliberately small, deeply understood ecosystem — every tool chosen for what it makes possible.',
    },
    items: [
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
    ],
  },
  process: {
    heading: {
      eyebrow: '04 — Process',
      lead: 'From intent to',
      accent: ' intelligence.',
      description: 'A disciplined path from first question to continuous evolution.',
    },
    steps: [
      {
        title: 'Discover',
        description: 'We map goals, constraints and users to find the shape of the real problem.',
      },
      {
        title: 'Architect',
        description:
          'Domains, contracts and design tokens are defined before a component is built.',
      },
      {
        title: 'Craft',
        description: 'Small, cohesive components assembled with obsessive attention to detail.',
      },
      {
        title: 'Refine',
        description: 'Performance, accessibility and motion are measured, tuned and verified.',
      },
      {
        title: 'Evolve',
        description:
          'Automated delivery and observability keep the product improving after launch.',
      },
    ],
  },
  faq: {
    heading: {
      eyebrow: '05 — FAQ',
      lead: 'Questions,',
      accent: ' answered.',
      description: 'Short answers about how we think and how we work.',
    },
    items: [
      {
        question: 'What does "intelligent" web development mean?',
        answer:
          'Products that adapt to context and intent — through thoughtful architecture first, and applied AI where it truly helps.',
      },
      {
        question: 'Do you work only with Vue.js?',
        answer:
          'Vue and TypeScript are our home base, but the principles — domains, tokens, validation, performance — apply to any modern stack.',
      },
      {
        question: 'Will my product work offline?',
        answer:
          'Yes. We build Progressive Web Apps with service workers, installability and deliberate caching strategies.',
      },
      {
        question: 'How do you approach accessibility?',
        answer:
          'As a baseline, not a feature: semantic markup, keyboard support, visible focus, contrast and reduced-motion respect from day one.',
      },
    ],
  },
  footer: {
    tagline: 'Intelligent systems. Thoughtful architecture. Exceptional design.',
    legal: '© {year} Intelligent Web Development. All rights reserved.',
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
          { label: 'FAQ', href: `#${SECTION_ID.faq}` },
        ],
      },
    ],
  },
}
