<script setup lang="ts">
import BaseIcon from './BaseIcon.vue'

withDefaults(defineProps<{ tone?: 'info' | 'success' }>(), { tone: 'info' })
</script>

<template>
  <div :class="['banner', `banner--${tone}`]" role="status">
    <BaseIcon :name="tone === 'success' ? 'check' : 'info'" :size="18" class="banner__icon" />
    <p class="banner__message"><slot /></p>
    <div v-if="$slots.actions" class="banner__actions"><slot name="actions" /></div>
  </div>
</template>

<style scoped>
.banner {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-3) var(--space-3) var(--space-3) var(--space-5);
  border: 1px solid var(--color-border-default);
  border-radius: var(--radius-pill);
  background: var(--color-surface-2);
  box-shadow: var(--shadow-lg);
  font-size: var(--text-sm);
}

.banner__icon {
  flex: none;
  color: var(--color-accent-400);
}

.banner--success .banner__icon {
  color: #6ee7b7;
}

.banner__message {
  flex: 1;
}

.banner__actions {
  display: flex;
  gap: var(--space-2);
}
</style>
