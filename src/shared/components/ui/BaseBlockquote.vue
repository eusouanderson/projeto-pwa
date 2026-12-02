<script setup lang="ts">
defineProps<{ cite?: string }>()
</script>

<template>
  <figure class="quote">
    <blockquote class="quote__body"><slot /></blockquote>
    <figcaption v-if="cite" class="quote__cite">{{ cite }}</figcaption>
  </figure>
</template>

<style scoped>
.quote {
  padding-left: var(--space-5);
  border-left: 2px solid var(--color-accent-500);
}

.quote__body {
  font-size: var(--text-2xl);
  line-height: 1.4;
  letter-spacing: -0.02em;
}

.quote__cite {
  margin-top: var(--space-4);
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--color-text-tertiary);
}
</style>
