import { ref, type Ref } from 'vue'
import { registerSW } from 'virtual:pwa-register'

interface ServiceWorkerState {
  needRefresh: Ref<boolean>
  offlineReady: Ref<boolean>
  applyUpdate: () => Promise<void>
  dismiss: () => void
}

/** Registers the service worker and exposes update lifecycle state to the UI. */
export function registerServiceWorker(): ServiceWorkerState {
  const needRefresh = ref(false)
  const offlineReady = ref(false)

  const updateSW = registerSW({
    onNeedRefresh: () => {
      needRefresh.value = true
    },
    onOfflineReady: () => {
      offlineReady.value = true
    },
  })

  return {
    needRefresh,
    offlineReady,
    applyUpdate: () => updateSW(true),
    dismiss: () => {
      needRefresh.value = false
      offlineReady.value = false
    },
  }
}
