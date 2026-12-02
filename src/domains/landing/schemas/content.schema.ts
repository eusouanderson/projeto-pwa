import { z } from 'zod'
import { ICON_NAMES } from '@/shared/types/icon'

const sectionIdSchema = z.string().regex(/^[a-z]+(-[a-z]+)*$/, 'Section ids must be kebab-case')
const anchorHrefSchema = z.string().regex(/^#[a-z]+(-[a-z]+)*$/, 'Anchors must be "#kebab-case"')
const textSchema = z.string().min(1)

const sectionHeadingSchema = z.object({
  eyebrow: textSchema,
  lead: textSchema,
  accent: textSchema,
  description: textSchema,
})

export const navigationSchema = z
  .object({
    brand: textSchema,
    links: z.array(z.object({ sectionId: sectionIdSchema, label: textSchema })).min(1),
    cta: z.object({ label: textSchema, href: anchorHrefSchema }),
  })
  .refine((nav) => new Set(nav.links.map((l) => l.sectionId)).size === nav.links.length, {
    message: 'Navigation section ids must be unique',
  })

export const heroSchema = z.object({
  eyebrow: textSchema,
  headlineLead: textSchema,
  headlineAccent: textSchema,
  description: z.string().min(40),
  primaryCta: z.object({ label: textSchema, href: anchorHrefSchema }),
  secondaryCta: z.object({ label: textSchema, href: anchorHrefSchema }),
  stats: z.array(z.object({ value: textSchema, label: textSchema })).length(3),
})

export const philosophySchema = z.object({
  eyebrow: textSchema,
  headlineLead: textSchema,
  headlineAccent: textSchema,
  statement: textSchema,
  statementCite: textSchema,
  principles: z.array(z.object({ title: textSchema, description: textSchema })).min(3),
})

export const capabilitySchema = z.object({
  id: sectionIdSchema,
  title: textSchema,
  description: textSchema,
  icon: z.enum(ICON_NAMES),
  highlights: z.array(textSchema).min(2).max(4),
})

export const technologySchema = z.object({
  id: sectionIdSchema,
  name: textSchema,
  role: textSchema,
  description: textSchema,
  tags: z.array(textSchema).min(1),
})

export const processStepSchema = z.object({ title: textSchema, description: textSchema })

export const faqItemSchema = z.object({ question: textSchema, answer: textSchema })

export const footerSchema = z.object({
  tagline: textSchema,
  legal: textSchema,
  columns: z.array(
    z.object({
      title: textSchema,
      links: z.array(z.object({ label: textSchema, href: anchorHrefSchema })),
    }),
  ),
})

export const uiSchema = z.object({
  skipLink: textSchema,
  languageLabel: textSchema,
  primaryNav: textSchema,
  mobileNav: textSchema,
  footerNav: textSchema,
  openMenu: textSchema,
  closeMenu: textSchema,
  backToTop: textSchema,
  scrollHint: textSchema,
  offline: textSchema,
  updateAvailable: textSchema,
  offlineReady: textSchema,
  update: textSchema,
  dismiss: textSchema,
  copy: textSchema,
  copied: textSchema,
})

export const paletteSchema = z.object({
  trigger: textSchema,
  title: textSchema,
  placeholder: textSchema,
  empty: textSchema,
  navigateHeading: textSchema,
  languageHeading: textSchema,
})

/** Complete, validated content for one locale. */
export const landingContentSchema = z.object({
  meta: z.object({ title: textSchema, description: textSchema }),
  ui: uiSchema,
  palette: paletteSchema,
  navigation: navigationSchema,
  hero: heroSchema,
  philosophy: philosophySchema,
  capabilities: z.object({
    heading: sectionHeadingSchema,
    items: z.array(capabilitySchema).min(1),
  }),
  technology: z.object({
    heading: sectionHeadingSchema,
    items: z.array(technologySchema).min(1),
  }),
  process: z.object({ heading: sectionHeadingSchema, steps: z.array(processStepSchema).min(3) }),
  faq: z.object({ heading: sectionHeadingSchema, items: z.array(faqItemSchema).min(2) }),
  footer: footerSchema,
})
