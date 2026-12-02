<script setup lang="ts">
import BaseIcon from './BaseIcon.vue'
import type { IconName } from '../../types/icon'

export type ButtonVariant = 'primary' | 'secondary' | 'ghost'

withDefaults(
  defineProps<{
    variant?: ButtonVariant
    href?: string
    icon?: IconName
    size?: 'md' | 'lg'
  }>(),
  { variant: 'primary', size: 'md' },
)
</script>

<template>
  <component
    :is="href ? 'a' : 'button'"
    :href="href"
    :type="href ? undefined : 'button'"
    :class="['btn', `btn--${variant}`, `btn--${size}`]"
  >
    <span class="btn__label"><slot /></span>
    <BaseIcon v-if="icon" :name="icon" :size="18" class="btn__icon" />
  </component>
</template>

<style scoped>
.btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  border-radius: var(--radius-pill);
  font-weight: 500;
  letter-spacing: -0.01em;
  white-space: nowrap;
  transition:
    background-color var(--duration-base) var(--ease-out),
    border-color var(--duration-base) var(--ease-out),
    color var(--duration-base) var(--ease-out),
    transform var(--duration-base) var(--ease-out),
    box-shadow var(--duration-base) var(--ease-out);
}

.btn--md {
  padding: 0.6rem 1.15rem;
  font-size: var(--text-sm);
}

.btn--lg {
  padding: 0.95rem 1.6rem;
  font-size: var(--text-base);
}

.btn__icon {
  transition: transform var(--duration-base) var(--ease-out);
}

.btn:hover .btn__icon {
  transform: translateX(3px);
}

.btn:active {
  transform: scale(0.98);
}

.btn--primary {
  background: var(--color-text-primary);
  color: var(--color-surface-0);
  box-shadow: 0 0 0 1px rgb(255 255 255 / 0.15) inset;
}

.btn--primary:hover {
  background: #fff;
  box-shadow: var(--shadow-glow);
}

.btn--secondary {
  border: 1px solid var(--color-border-default);
  background: rgb(255 255 255 / 0.03);
  color: var(--color-text-primary);
}

.btn--secondary:hover {
  border-color: var(--color-border-strong);
  background: rgb(255 255 255 / 0.07);
}

.btn--ghost {
  color: var(--color-text-secondary);
}

.btn--ghost:hover {
  color: var(--color-text-primary);
}
</style>
