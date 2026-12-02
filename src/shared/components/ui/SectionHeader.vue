<script setup lang="ts">
defineProps<{
  eyebrow: string
  headingId: string
  description?: string
}>()
</script>

<template>
  <header class="section-header">
    <p class="section__eyebrow">{{ eyebrow }}</p>
    <h2 :id="headingId" class="section-header__title"><slot /></h2>
    <p v-if="description" class="section-header__description">{{ description }}</p>
  </header>
</template>

<style scoped>
.section-header {
  display: grid;
  gap: var(--space-5);
  max-width: 46rem;
}

.section-header__title {
  font-size: var(--text-4xl);
  line-height: 1.05;
  letter-spacing: var(--tracking-display);
}

.section-header__description {
  max-width: 38rem;
  font-size: var(--text-lg);
  color: var(--color-text-secondary);
}
</style>
