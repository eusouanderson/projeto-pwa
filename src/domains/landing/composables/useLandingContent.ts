import { computed } from 'vue'
import { useLocale } from '@/shared/composables/useLocale'
import { landingContentByLocale } from '../constants/landing-content'

/** Reactive, validated content for the active locale. */
export function useLandingContent() {
  const { locale } = useLocale()
  const content = computed(() => landingContentByLocale[locale.value])
  return { content }
}
