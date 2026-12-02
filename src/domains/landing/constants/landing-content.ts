import type { Locale } from '@/shared/types/locale'
import { landingContentSchema } from '../schemas/content.schema'
import type { LandingContent } from '../types/content'
import { contentEn } from './content/en'
import { contentPt } from './content/pt'

/** Every locale is validated at load time, so a malformed translation fails fast. */
export const landingContentByLocale: Record<Locale, LandingContent> = {
  en: landingContentSchema.parse(contentEn),
  pt: landingContentSchema.parse(contentPt),
}
