<script setup lang="ts">
import type { Technology } from '../../types/content'

defineProps<{ technology: Technology; index: number }>()
</script>

<template>
  <article class="tech">
    <span class="tech__index">0{{ index + 1 }}</span>
    <div class="tech__main">
      <h3 class="tech__name">{{ technology.name }}</h3>
      <p class="tech__role">{{ technology.role }}</p>
    </div>
    <p class="tech__description">{{ technology.description }}</p>
    <ul class="tech__tags">
      <li v-for="tag in technology.tags" :key="tag" class="tech__tag">{{ tag }}</li>
    </ul>
  </article>
</template>

<style scoped>
.tech {
  display: grid;
  gap: var(--space-3);
  padding: var(--space-6) var(--space-4);
  border-top: 1px solid var(--color-border-subtle);
  transition:
    background-color var(--duration-base) var(--ease-out),
    padding var(--duration-base) var(--ease-out);
}

.tech:hover {
  background: linear-gradient(90deg, rgb(109 124 255 / 0.07), transparent 70%);
}

.tech__index {
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  color: var(--color-accent-400);
}

.tech__name {
  font-size: var(--text-3xl);
  line-height: 1.05;
  letter-spacing: var(--tracking-display);
}

.tech__role {
  margin-top: var(--space-1);
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--color-text-tertiary);
}

.tech__description {
  color: var(--color-text-secondary);
}

.tech__tags {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
}

.tech__tag {
  padding: 0.25rem 0.7rem;
  border: 1px solid var(--color-border-default);
  border-radius: var(--radius-pill);
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
}

@media (min-width: 64rem) {
  .tech {
    grid-template-columns: 3rem 1.1fr 1.2fr 1fr;
    align-items: center;
    gap: var(--space-6);
  }

  .tech__tags {
    justify-content: flex-end;
  }
}
</style>
