import type { Locale } from '@/shared/types/locale'

/** Language names are shown in their own language and are never translated. */
export const LANGUAGE_OPTIONS: readonly { value: Locale; label: string; ariaLabel: string }[] = [
  { value: 'en', label: 'EN', ariaLabel: 'English' },
  { value: 'pt', label: 'PT', ariaLabel: 'Português' },
]
