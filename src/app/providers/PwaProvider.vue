<script setup lang="ts">
import { useLandingContent } from '@/domains/landing/composables/useLandingContent'
import { registerServiceWorker } from '@/infrastructure/pwa/registerServiceWorker'
import OfflineIndicator from '@/shared/components/feedback/OfflineIndicator.vue'
import BaseBanner from '@/shared/components/ui/BaseBanner.vue'

const { needRefresh, offlineReady, applyUpdate, dismiss } = registerServiceWorker()
const { content } = useLandingContent()
</script>

<template>
  <OfflineIndicator :message="content.ui.offline" />
  <Transition name="toast">
    <BaseBanner
      v-if="needRefresh || offlineReady"
      class="pwa-toast"
      :tone="needRefresh ? 'info' : 'success'"
    >
      {{ needRefresh ? content.ui.updateAvailable : content.ui.offlineReady }}
      <template #actions>
        <button v-if="needRefresh" class="pwa-toast__primary" type="button" @click="applyUpdate">
          {{ content.ui.update }}
        </button>
        <button type="button" @click="dismiss">{{ content.ui.dismiss }}</button>
      </template>
    </BaseBanner>
  </Transition>
</template>

<style scoped>
.pwa-toast {
  position: fixed;
  right: var(--space-5);
  bottom: var(--space-5);
  z-index: var(--z-overlay);
}

.pwa-toast :deep(.banner__actions button) {
  padding: 0.4rem 0.9rem;
  border-radius: var(--radius-pill);
  color: var(--color-text-secondary);
}

.pwa-toast :deep(.banner__actions button:hover) {
  color: var(--color-text-primary);
}

.pwa-toast :deep(.banner__actions .pwa-toast__primary) {
  background: var(--color-text-primary);
  color: var(--color-surface-0);
}

.toast-enter-active,
.toast-leave-active {
  transition:
    opacity var(--duration-base) var(--ease-out),
    transform var(--duration-base) var(--ease-out);
}

.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateY(1rem);
}

@media (max-width: 40rem) {
  .pwa-toast {
    right: var(--space-4);
    left: var(--space-4);
  }
}
</style>
