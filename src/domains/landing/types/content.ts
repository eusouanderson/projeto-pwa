import type { z } from 'zod'
import type { landingContentSchema } from '../schemas/content.schema'

export type LandingContent = z.infer<typeof landingContentSchema>
export type NavigationConfig = LandingContent['navigation']
export type Capability = LandingContent['capabilities']['items'][number]
export type Technology = LandingContent['technology']['items'][number]
