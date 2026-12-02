<script setup lang="ts">
import BaseBadge from '@/shared/components/ui/BaseBadge.vue'
import BaseCard from '@/shared/components/ui/BaseCard.vue'
import BaseIcon from '@/shared/components/ui/BaseIcon.vue'
import type { Capability } from '../../types/content'

defineProps<{ capability: Capability; index: number }>()
</script>

<template>
  <BaseCard>
    <div class="card__head">
      <span class="card__icon"><BaseIcon :name="capability.icon" :size="22" /></span>
      <span class="card__index">0{{ index + 1 }}</span>
    </div>
    <h3 class="card__title">{{ capability.title }}</h3>
    <p class="card__description">{{ capability.description }}</p>
    <ul class="card__highlights">
      <li v-for="highlight in capability.highlights" :key="highlight">
        <BaseBadge>{{ highlight }}</BaseBadge>
      </li>
    </ul>
  </BaseCard>
</template>

<style scoped>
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
</style>
