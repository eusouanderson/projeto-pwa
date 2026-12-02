import { onBeforeUnmount, onMounted, type Ref } from 'vue'
import { clamp } from '../utils/clamp'
import { useReducedMotion } from './useReducedMotion'

/**
 * Writes normalized pointer offsets (-1…1) to `--parallax-x` / `--parallax-y`
 * on the target, and scroll progress (0…1) to `--scroll-progress`.
 * Layers consume these variables with their own depth multipliers in CSS.
 */
export function usePointerParallax(target: Ref<HTMLElement | null>): void {
  const reducedMotion = useReducedMotion()
  let frame = 0
  let pointerX = 0
  let pointerY = 0

  const flush = (): void => {
    frame = 0
    const element = target.value
    if (!element) return
    const rect = element.getBoundingClientRect()
    const progress = clamp(-rect.top / Math.max(rect.height, 1), 0, 1)
    element.style.setProperty('--parallax-x', pointerX.toFixed(3))
    element.style.setProperty('--parallax-y', pointerY.toFixed(3))
    element.style.setProperty('--scroll-progress', progress.toFixed(3))
  }
  const schedule = (): void => {
    if (!frame) frame = requestAnimationFrame(flush)
  }
  const onPointerMove = (event: PointerEvent): void => {
    pointerX = (event.clientX / window.innerWidth) * 2 - 1
    pointerY = (event.clientY / window.innerHeight) * 2 - 1
    schedule()
  }

  onMounted(() => {
    if (reducedMotion.value) return
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('scroll', schedule, { passive: true })
  })
  onBeforeUnmount(() => {
    window.removeEventListener('pointermove', onPointerMove)
    window.removeEventListener('scroll', schedule)
    if (frame) cancelAnimationFrame(frame)
  })
}
