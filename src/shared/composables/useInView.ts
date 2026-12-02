import { onBeforeUnmount, onMounted, ref, type Ref } from 'vue'

interface UseInViewOptions {
  /** Stop observing after the first intersection. */
  once?: boolean
  rootMargin?: string
  threshold?: number
}

/** Tracks whether an element is within the viewport. */
export function useInView(
  target: Ref<HTMLElement | null>,
  { once = true, rootMargin = '0px 0px -12% 0px', threshold = 0.1 }: UseInViewOptions = {},
): Ref<boolean> {
  const isInView = ref(false)
  let observer: IntersectionObserver | undefined

  onMounted(() => {
    const element = target.value
    if (!element) return
    if (!('IntersectionObserver' in window)) {
      isInView.value = true
      return
    }
    observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return
        isInView.value = entry.isIntersecting
        if (entry.isIntersecting && once) observer?.disconnect()
      },
      { rootMargin, threshold },
    )
    observer.observe(element)
  })
  onBeforeUnmount(() => observer?.disconnect())

  return isInView
}
