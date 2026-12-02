import { onBeforeUnmount, ref, watch } from 'vue'

/** Open/close state for the mobile menu, with Escape handling and body scroll lock. */
export function useMobileMenu() {
  const isOpen = ref(false)

  const open = (): void => {
    isOpen.value = true
  }
  const close = (): void => {
    isOpen.value = false
  }
  const toggle = (): void => {
    isOpen.value = !isOpen.value
  }
  const onKeydown = (event: KeyboardEvent): void => {
    if (event.key === 'Escape') close()
  }

  watch(isOpen, (value) => {
    document.documentElement.style.overflow = value ? 'hidden' : ''
    if (value) document.addEventListener('keydown', onKeydown)
    else document.removeEventListener('keydown', onKeydown)
  })
  onBeforeUnmount(() => {
    document.documentElement.style.overflow = ''
    document.removeEventListener('keydown', onKeydown)
  })

  return { isOpen, open, close, toggle }
}
