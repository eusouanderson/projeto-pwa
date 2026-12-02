/** Language-neutral code sample shown in the Technology section. */
export const TECHNOLOGY_SNIPPET = {
  filename: 'capability.schema.ts',
  code: `import { z } from 'zod'

export const capabilitySchema = z.object({
  id: z.string(),
  title: z.string(),
  icon: z.enum(ICON_NAMES),
})

// One source of truth: runtime + compile time.
export type Capability = z.infer<typeof capabilitySchema>`,
} as const
