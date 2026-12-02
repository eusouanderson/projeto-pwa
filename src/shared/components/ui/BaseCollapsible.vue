<script setup lang="ts">
import { ref, useId } from 'vue'
import BaseIcon from './BaseIcon.vue'

const props = withDefaults(defineProps<{ title: string; defaultOpen?: boolean }>(), {
  defaultOpen: false,
})

const isOpen = ref(props.defaultOpen)
const uid = useId()
</script>

<template>
  <div class="collapsible" :class="{ 'collapsible--open': isOpen }">
    <h3 class="collapsible__heading">
      <button
        :id="`${uid}-trigger`"
        class="collapsible__trigger"
        type="button"
        :aria-expanded="isOpen"
        :aria-controls="`${uid}-panel`"
        @click="isOpen = !isOpen"
      >
        <span>{{ title }}</span>
        <BaseIcon name="chevron-down" :size="20" class="collapsible__chevron" />
      </button>
    </h3>
    <div
      :id="`${uid}-panel`"
      class="collapsible__panel"
      role="region"
      :aria-labelledby="`${uid}-trigger`"
    >
      <div class="collapsible__inner"><slot /></div>
    </div>
  </div>
</template>

<style scoped>
.collapsible {
  border-top: 1px solid var(--color-border-subtle);
}

.collapsible__heading {
  font-size: inherit;
  letter-spacing: normal;
}

.collapsible__trigger {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
  width: 100%;
  padding-block: var(--space-5);
  text-align: left;
  font-size: var(--text-xl);
  font-weight: 600;
  letter-spacing: var(--tracking-heading);
  transition: color var(--duration-base) var(--ease-out);
}

.collapsible__trigger:hover {
  color: var(--color-accent-400);
}

.collapsible__chevron {
  flex: none;
  transition: transform var(--duration-base) var(--ease-out);
}

.collapsible--open .collapsible__chevron {
  transform: rotate(180deg);
}

.collapsible__panel {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows var(--duration-base) var(--ease-out);
}

.collapsible--open .collapsible__panel {
  grid-template-rows: 1fr;
}

.collapsible__inner {
  overflow: hidden;
  color: var(--color-text-secondary);
}

.collapsible--open .collapsible__inner {
  padding-bottom: var(--space-5);
}

.collapsible:not(.collapsible--open) .collapsible__inner {
  visibility: hidden;
}
</style>
