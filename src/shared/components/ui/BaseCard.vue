<script setup lang="ts">
import { usePointerSheen } from '../../composables/usePointerSheen'

withDefaults(defineProps<{ tag?: string; interactive?: boolean }>(), {
  tag: 'article',
  interactive: true,
})

const { onPointerMove } = usePointerSheen()
</script>

<template>
  <component
    :is="tag"
    :class="['card', { 'card--interactive': interactive }]"
    @pointermove="interactive ? onPointerMove($event) : undefined"
  >
    <slot />
  </component>
</template>

<style scoped>
.card {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  height: 100%;
  padding: var(--space-6);
  border: 1px solid var(--color-border-subtle);
  border-radius: var(--radius-lg);
  background: linear-gradient(180deg, var(--color-surface-2), var(--color-surface-1));
  overflow: hidden;
  transition:
    border-color var(--duration-base) var(--ease-out),
    transform var(--duration-base) var(--ease-out),
    box-shadow var(--duration-base) var(--ease-out);
}

.card--interactive::before {
  content: '';
  position: absolute;
  inset: 0;
  background: var(--gradient-card-sheen);
  opacity: 0;
  transition: opacity var(--duration-base) var(--ease-out);
  pointer-events: none;
}

.card--interactive:hover {
  border-color: var(--color-border-default);
  transform: translateY(-4px);
  box-shadow: var(--shadow-lg);
}

.card--interactive:hover::before {
  opacity: 1;
}
</style>
