<script setup lang="ts">
import { registerServiceWorker } from '@/infrastructure/pwa/registerServiceWorker'
import OfflineIndicator from '@/shared/components/feedback/OfflineIndicator.vue'

const { needRefresh, offlineReady, applyUpdate, dismiss } = registerServiceWorker()
</script>

<template>
  <OfflineIndicator />
  <Transition name="toast">
    <div v-if="needRefresh || offlineReady" class="pwa-toast" role="status">
      <p>{{ needRefresh ? 'A new version is available.' : 'Ready to work offline.' }}</p>
      <div class="pwa-toast__actions">
        <button v-if="needRefresh" class="pwa-toast__primary" type="button" @click="applyUpdate">
          Update
        </button>
        <button type="button" @click="dismiss">Dismiss</button>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.pwa-toast {
  position: fixed;
  right: var(--space-5);
  bottom: var(--space-5);
  z-index: var(--z-overlay);
  display: flex;
  align-items: center;
  gap: var(--space-5);
  padding: var(--space-3) var(--space-3) var(--space-3) var(--space-5);
  border: 1px solid var(--color-border-default);
  border-radius: var(--radius-pill);
  background: var(--color-surface-2);
  box-shadow: var(--shadow-lg);
  font-size: var(--text-sm);
}

.pwa-toast__actions {
  display: flex;
  gap: var(--space-2);
}

.pwa-toast__actions button {
  padding: 0.4rem 0.9rem;
  border-radius: var(--radius-pill);
  color: var(--color-text-secondary);
}

.pwa-toast__actions button:hover {
  color: var(--color-text-primary);
}

.pwa-toast__actions .pwa-toast__primary {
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
    justify-content: space-between;
  }
}
</style>
