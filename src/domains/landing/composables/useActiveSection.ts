import { onBeforeUnmount, onMounted, ref, type Ref } from 'vue'

/** Scroll-spy: reports which of the given section ids currently crosses the viewport's focus band. */
export function useActiveSection(sectionIds: readonly string[]): Ref<string | null> {
  const activeId = ref<string | null>(null)
  let observer: IntersectionObserver | undefined

  onMounted(() => {
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) activeId.value = entry.target.id
        }
      },
      // A thin band around the upper-middle of the viewport.
      { rootMargin: '-40% 0px -55% 0px' },
    )
    for (const id of sectionIds) {
      const element = document.getElementById(id)
      if (element) observer.observe(element)
    }
  })
  onBeforeUnmount(() => observer?.disconnect())

  return activeId
}
