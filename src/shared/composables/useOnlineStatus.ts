import { onBeforeUnmount, onMounted, ref, type Ref } from 'vue'

export function useOnlineStatus(): Ref<boolean> {
  const isOnline = ref(true)
  const update = (): void => {
    isOnline.value = navigator.onLine
  }

  onMounted(() => {
    update()
    window.addEventListener('online', update)
    window.addEventListener('offline', update)
  })
  onBeforeUnmount(() => {
    window.removeEventListener('online', update)
    window.removeEventListener('offline', update)
  })

  return isOnline
}
