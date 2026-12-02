import { onMounted, onScopeDispose, ref, type Ref } from 'vue'

const QUERY = '(prefers-reduced-motion: reduce)'

export function useReducedMotion(): Ref<boolean> {
  const prefersReduced = ref(false)
  let media: MediaQueryList | undefined
  const update = (): void => {
    prefersReduced.value = media?.matches ?? false
  }

  onMounted(() => {
    media = window.matchMedia(QUERY)
    update()
    media.addEventListener('change', update)
  })
  onScopeDispose(() => media?.removeEventListener('change', update))

  return prefersReduced
}
