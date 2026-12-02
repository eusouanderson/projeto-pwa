import { readonly, ref, watch } from 'vue'
import { DEFAULT_LOCALE, isLocale, type Locale } from '../types/locale'

const STORAGE_KEY = 'iwd:locale'

function detectInitialLocale(): Locale {
  const stored = localStorage.getItem(STORAGE_KEY)
  if (isLocale(stored)) return stored
  return navigator.language.toLowerCase().startsWith('pt') ? 'pt' : DEFAULT_LOCALE
}

// Module-level state: one locale for the whole app.
const locale = ref<Locale>(detectInitialLocale())

watch(
  locale,
  (value) => {
    document.documentElement.lang = value === 'pt' ? 'pt-BR' : 'en'
    localStorage.setItem(STORAGE_KEY, value)
  },
  { immediate: true },
)

export function useLocale() {
  return {
    locale: readonly(locale),
    setLocale: (next: Locale): void => {
      locale.value = next
    },
  }
}
