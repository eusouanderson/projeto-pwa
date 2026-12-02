import { webManifestSchema } from './manifest.schema.ts'

/** Brand colors mirrored from src/styles/abstracts/tokens.css (surface-0). */
const MANIFEST_BACKGROUND = '#0a0a0d'

export const webManifest = webManifestSchema.parse({
  name: 'Intelligent Web Development',
  short_name: 'Intelligent',
  description: 'Engineering the future of the web with intelligent systems and exceptional design.',
  lang: 'en',
  display: 'standalone',
  orientation: 'any',
  background_color: MANIFEST_BACKGROUND,
  theme_color: MANIFEST_BACKGROUND,
  icons: [
    { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
    { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
    {
      src: 'icons/icon-maskable-512.png',
      sizes: '512x512',
      type: 'image/png',
      purpose: 'maskable',
    },
  ],
})
