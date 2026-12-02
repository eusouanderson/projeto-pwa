<script setup lang="ts">
withDefaults(defineProps<{ tone?: 'neutral' | 'accent'; mono?: boolean; dot?: boolean }>(), {
  tone: 'neutral',
})
</script>

<template>
  <span :class="['badge', `badge--${tone}`, { 'badge--mono': mono }]">
    <span v-if="dot" class="badge__dot" aria-hidden="true" />
    <slot />
  </span>
</template>

<style scoped>
.badge {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  padding: 0.25rem 0.7rem;
  border: 1px solid var(--color-border-default);
  border-radius: var(--radius-pill);
  font-size: var(--text-xs);
  line-height: 1.4;
  color: var(--color-text-secondary);
}

.badge--mono {
  font-family: var(--font-mono);
}

.badge--accent {
  border-color: rgb(140 143 255 / 0.35);
  background: rgb(109 124 255 / 0.1);
  color: var(--color-accent-400);
}

.badge__dot {
  width: 0.4rem;
  height: 0.4rem;
  border-radius: 50%;
  background: currentColor;
  box-shadow: 0 0 8px currentColor;
}
</style>
