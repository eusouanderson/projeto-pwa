<script setup lang="ts">
import { ref } from 'vue'
import { useInView } from '../../composables/useInView'

withDefaults(defineProps<{ tag?: string; delay?: number }>(), { tag: 'div', delay: 0 })

const element = ref<HTMLElement | null>(null)
const isVisible = useInView(element)
</script>

<template>
  <component
    :is="tag"
    ref="element"
    class="reveal"
    :class="{ 'reveal--visible': isVisible }"
    :style="{ '--reveal-delay': `${delay}ms` }"
  >
    <slot />
  </component>
</template>

<style scoped>
.reveal {
  opacity: 0;
  transform: translateY(1.75rem);
  filter: blur(6px);
  transition:
    opacity var(--duration-reveal) var(--ease-out) var(--reveal-delay),
    transform var(--duration-reveal) var(--ease-out) var(--reveal-delay),
    filter var(--duration-reveal) var(--ease-out) var(--reveal-delay);
}

.reveal--visible {
  opacity: 1;
  transform: none;
  filter: none;
}

@media (prefers-reduced-motion: reduce) {
  .reveal {
    opacity: 1;
    transform: none;
    filter: none;
  }
}
</style>
