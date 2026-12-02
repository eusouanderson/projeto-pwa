import { z } from 'zod'

const hexColorSchema = z.string().regex(/^#[0-9a-fA-F]{6}$/, 'Expected a 6-digit hex color')

const manifestIconSchema = z.object({
  src: z.string().min(1),
  sizes: z.string().regex(/^\d+x\d+$/),
  type: z.literal('image/png').or(z.literal('image/svg+xml')),
  purpose: z.enum(['any', 'maskable']).optional(),
})

/** Runtime contract for the Web App Manifest consumed by vite-plugin-pwa. */
export const webManifestSchema = z.object({
  name: z.string().min(1),
  short_name: z.string().min(1).max(12),
  description: z.string().min(1),
  lang: z.string(),
  display: z.enum(['standalone', 'minimal-ui', 'fullscreen']),
  orientation: z.enum(['any', 'portrait', 'landscape']),
  background_color: hexColorSchema,
  theme_color: hexColorSchema,
  icons: z.array(manifestIconSchema).min(2),
})

export type WebManifest = z.infer<typeof webManifestSchema>
