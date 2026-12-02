<script setup lang="ts" generic="T extends string">
export interface ToggleOption<V extends string> {
  value: V
  label: string
  ariaLabel?: string
}

const props = defineProps<{ modelValue: T; options: readonly ToggleOption<T>[]; label: string }>()
const emit = defineEmits<{ 'update:modelValue': [value: T] }>()

function onKeydown(event: KeyboardEvent): void {
  const step =
    event.key === 'ArrowRight' || event.key === 'ArrowDown'
      ? 1
      : event.key === 'ArrowLeft' || event.key === 'ArrowUp'
        ? -1
        : 0
  if (!step) return
  event.preventDefault()
  const index = props.options.findIndex((o) => o.value === props.modelValue)
  const next = props.options[(index + step + props.options.length) % props.options.length]
  if (!next) return
  emit('update:modelValue', next.value)
  const group = event.currentTarget
  if (group instanceof HTMLElement) {
    requestAnimationFrame(() => group.querySelector<HTMLElement>('[aria-checked="true"]')?.focus())
  }
}
</script>

<template>
  <div class="toggle-group" role="radiogroup" :aria-label="label" @keydown="onKeydown">
    <button
      v-for="option in options"
      :key="option.value"
      type="button"
      role="radio"
      class="toggle-group__item"
      :aria-checked="modelValue === option.value"
      :aria-label="option.ariaLabel"
      :tabindex="modelValue === option.value ? 0 : -1"
      @click="emit('update:modelValue', option.value)"
    >
      {{ option.label }}
    </button>
  </div>
</template>

<style scoped>
.toggle-group {
  display: inline-flex;
  padding: 0.2rem;
  border: 1px solid var(--color-border-default);
  border-radius: var(--radius-pill);
  background: rgb(255 255 255 / 0.03);
}

.toggle-group__item {
  min-width: 2.5rem;
  padding: 0.3rem 0.7rem;
  border-radius: var(--radius-pill);
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  letter-spacing: 0.08em;
  color: var(--color-text-secondary);
  transition:
    background-color var(--duration-base) var(--ease-out),
    color var(--duration-base) var(--ease-out);
}

.toggle-group__item:hover {
  color: var(--color-text-primary);
}

.toggle-group__item[aria-checked='true'] {
  background: var(--color-text-primary);
  color: var(--color-surface-0);
}
</style>
