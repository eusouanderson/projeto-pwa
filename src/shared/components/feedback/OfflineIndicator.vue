<script setup lang="ts">
import { useOnlineStatus } from '../../composables/useOnlineStatus'
import BaseIcon from '../ui/BaseIcon.vue'

const isOnline = useOnlineStatus()
</script>

<template>
  <Transition name="toast">
    <div v-if="!isOnline" class="offline" role="status">
      <BaseIcon name="wifi-off" :size="16" />
      <span>You're offline — viewing the cached experience.</span>
    </div>
  </Transition>
</template>

<style scoped>
.offline {
  position: fixed;
  left: 50%;
  bottom: var(--space-5);
  z-index: var(--z-overlay);
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-3) var(--space-5);
  border: 1px solid var(--color-border-default);
  border-radius: var(--radius-pill);
  background: var(--color-surface-2);
  box-shadow: var(--shadow-lg);
  font-size: var(--text-sm);
  transform: translateX(-50%);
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
  transform: translate(-50%, 1rem);
}
</style>
