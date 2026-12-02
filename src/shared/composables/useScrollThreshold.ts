import { onBeforeUnmount, onMounted, ref, type Ref } from 'vue'

/** True once the page has been scrolled past `offset` pixels. rAF-throttled. */
export function useScrollThreshold(offset: number): Ref<boolean> {
  const passed = ref(false)
  let frame = 0

  const evaluate = (): void => {
    frame = 0
    passed.value = window.scrollY > offset
  }
  const onScroll = (): void => {
    if (!frame) frame = requestAnimationFrame(evaluate)
  }

  onMounted(() => {
    evaluate()
    window.addEventListener('scroll', onScroll, { passive: true })
  })
  onBeforeUnmount(() => {
    window.removeEventListener('scroll', onScroll)
    if (frame) cancelAnimationFrame(frame)
  })

  return passed
}
