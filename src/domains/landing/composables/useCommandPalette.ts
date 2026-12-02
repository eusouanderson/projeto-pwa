import { onBeforeUnmount, onMounted, ref } from 'vue'

/** Open state for the command palette, toggled with Ctrl/⌘ + K. */
export function useCommandPalette() {
  const isOpen = ref(false)
  const onKeydown = (event: KeyboardEvent): void => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault()
      isOpen.value = !isOpen.value
    }
  }
  onMounted(() => window.addEventListener('keydown', onKeydown))
  onBeforeUnmount(() => window.removeEventListener('keydown', onKeydown))
  return {
    isOpen,
    open: () => (isOpen.value = true),
    close: () => (isOpen.value = false),
  }
}
