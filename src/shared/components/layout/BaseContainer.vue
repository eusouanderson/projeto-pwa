<script setup lang="ts">
withDefaults(defineProps<{ tag?: string; size?: 'md' | 'lg' }>(), { tag: 'div', size: 'lg' })
</script>

<template>
  <component :is="tag" :class="['container', `container--${size}`]"><slot /></component>
</template>

<style scoped>
.container {
  width: 100%;
  margin-inline: auto;
  padding-inline: var(--gutter);
}

.container--md {
  max-width: calc(var(--container-md) + var(--gutter) * 2);
}

.container--lg {
  max-width: calc(var(--container-lg) + var(--gutter) * 2);
}
</style>
