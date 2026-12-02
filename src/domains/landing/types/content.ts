import type { z } from 'zod'
import type {
  capabilitySchema,
  footerSchema,
  heroSchema,
  navigationSchema,
  philosophySchema,
  processStepSchema,
  technologySchema,
} from '../schemas/content.schema'

export type NavigationConfig = z.infer<typeof navigationSchema>
export type NavigationLink = NavigationConfig['links'][number]
export type HeroContent = z.infer<typeof heroSchema>
export type PhilosophyContent = z.infer<typeof philosophySchema>
export type Capability = z.infer<typeof capabilitySchema>
export type Technology = z.infer<typeof technologySchema>
export type ProcessStep = z.infer<typeof processStepSchema>
export type FooterContent = z.infer<typeof footerSchema>
