<script setup lang="ts">
import { useOnlineStatus } from '../../composables/useOnlineStatus'
import BaseBanner from '../ui/BaseBanner.vue'

defineProps<{ message: string }>()

const isOnline = useOnlineStatus()
</script>

<template>
  <Transition name="toast">
    <BaseBanner v-if="!isOnline" class="offline">{{ message }}</BaseBanner>
  </Transition>
</template>

<style scoped>
.offline {
  position: fixed;
  left: 50%;
  bottom: var(--space-5);
  z-index: var(--z-overlay);
  width: max-content;
  max-width: calc(100% - var(--space-6));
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
