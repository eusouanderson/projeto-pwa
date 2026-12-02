<script setup lang="ts">
import BaseIcon from '@/shared/components/ui/BaseIcon.vue'
import { usePointerSheen } from '../../composables/usePointerSheen'
import type { Capability } from '../../types/content'

defineProps<{ capability: Capability; index: number }>()

const { onPointerMove } = usePointerSheen()
</script>

<template>
  <article class="card" @pointermove="onPointerMove">
    <div class="card__head">
      <span class="card__icon"><BaseIcon :name="capability.icon" :size="22" /></span>
      <span class="card__index">0{{ index + 1 }}</span>
    </div>
    <h3 class="card__title">{{ capability.title }}</h3>
    <p class="card__description">{{ capability.description }}</p>
    <ul class="card__highlights">
      <li v-for="highlight in capability.highlights" :key="highlight" class="card__highlight">
        {{ highlight }}
      </li>
    </ul>
  </article>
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

.card::before {
  content: '';
  position: absolute;
  inset: 0;
  background: var(--gradient-card-sheen);
  opacity: 0;
  transition: opacity var(--duration-base) var(--ease-out);
  pointer-events: none;
}

.card:hover {
  border-color: var(--color-border-default);
  transform: translateY(-4px);
  box-shadow: var(--shadow-lg);
}

.card:hover::before {
  opacity: 1;
}

.card__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: var(--space-4);
}

.card__icon {
  display: grid;
  place-items: center;
  width: 2.75rem;
  height: 2.75rem;
  border: 1px solid var(--color-border-default);
  border-radius: var(--radius-md);
  background: rgb(109 124 255 / 0.08);
  color: var(--color-accent-400);
}

.card__index {
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  color: var(--color-text-tertiary);
}

.card__title {
  font-size: var(--text-xl);
}

.card__description {
  color: var(--color-text-secondary);
}

.card__highlights {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
  margin-top: auto;
  padding-top: var(--space-3);
}

.card__highlight {
  padding: 0.25rem 0.7rem;
  border: 1px solid var(--color-border-subtle);
  border-radius: var(--radius-pill);
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
}
</style>
