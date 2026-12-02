import { z } from 'zod'
import { ICON_NAMES } from '@/shared/types/icon'

const sectionIdSchema = z.string().regex(/^[a-z]+(-[a-z]+)*$/, 'Section ids must be kebab-case')
const anchorHrefSchema = z.string().regex(/^#[a-z]+(-[a-z]+)*$/, 'Anchors must be "#kebab-case"')

export const navigationSchema = z
  .object({
    brand: z.string().min(1),
    links: z
      .array(z.object({ sectionId: sectionIdSchema, label: z.string().min(1) }))
      .min(1),
    cta: z.object({ label: z.string().min(1), href: anchorHrefSchema }),
  })
  .refine((nav) => new Set(nav.links.map((l) => l.sectionId)).size === nav.links.length, {
    message: 'Navigation section ids must be unique',
  })

export const heroSchema = z.object({
  eyebrow: z.string(),
  headlineLead: z.string(),
  headlineAccent: z.string(),
  description: z.string().min(40),
  primaryCta: z.object({ label: z.string(), href: anchorHrefSchema }),
  secondaryCta: z.object({ label: z.string(), href: anchorHrefSchema }),
  stats: z.array(z.object({ value: z.string(), label: z.string() })).length(3),
})

export const philosophySchema = z.object({
  eyebrow: z.string(),
  headlineLead: z.string(),
  headlineAccent: z.string(),
  statement: z.string(),
  principles: z
    .array(z.object({ title: z.string(), description: z.string() }))
    .min(3),
})

export const capabilitySchema = z.object({
  id: sectionIdSchema,
  title: z.string(),
  description: z.string(),
  icon: z.enum(ICON_NAMES),
  highlights: z.array(z.string()).min(2).max(4),
})
export const capabilitiesSchema = z.array(capabilitySchema).min(1)

export const technologySchema = z.object({
  id: sectionIdSchema,
  name: z.string(),
  role: z.string(),
  description: z.string(),
  tags: z.array(z.string()).min(1),
})
export const technologiesSchema = z.array(technologySchema).min(1)

export const processStepSchema = z.object({
  title: z.string(),
  description: z.string(),
})
export const processSchema = z.array(processStepSchema).min(3)

export const footerSchema = z.object({
  tagline: z.string(),
  columns: z.array(
    z.object({
      title: z.string(),
      links: z.array(z.object({ label: z.string(), href: anchorHrefSchema })),
    }),
  ),
})
