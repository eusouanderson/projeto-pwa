<script setup lang="ts">
import BaseButton from '@/shared/components/ui/BaseButton.vue'
import LanguageSwitcher from '../LanguageSwitcher/LanguageSwitcher.vue'
import type { NavigationConfig } from '../../types/content'

defineProps<{ id: string; navigation: NavigationConfig; activeId: string | null; label: string }>()
defineEmits<{ navigate: [] }>()
</script>

<template>
  <div :id="id" class="menu" role="dialog" aria-modal="true" :aria-label="label">
    <nav class="menu__nav" :aria-label="label">
      <ul class="menu__list">
        <li v-for="(link, index) in navigation.links" :key="link.sectionId">
          <a
            class="menu__link"
            :class="{ 'menu__link--active': activeId === link.sectionId }"
            :href="`#${link.sectionId}`"
            :style="{ '--index': index }"
            @click="$emit('navigate')"
          >
            <span class="menu__index">0{{ index + 1 }}</span>
            {{ link.label }}
          </a>
        </li>
      </ul>
      <div class="menu__footer">
        <BaseButton :href="navigation.cta.href" size="lg" @click="$emit('navigate')">{{
          navigation.cta.label
        }}</BaseButton>
        <LanguageSwitcher />
      </div>
    </nav>
  </div>
</template>

<style scoped>
.menu {
  position: fixed;
  inset: 0;
  z-index: calc(var(--z-nav) - 1);
  display: flex;
  padding: calc(var(--nav-height) + var(--space-6)) var(--gutter) var(--space-7);
  background: rgb(10 10 13 / 0.96);
  backdrop-filter: blur(24px);
  overflow-y: auto;
}

.menu__nav {
  display: grid;
  align-content: space-between;
  gap: var(--space-7);
  width: 100%;
}

.menu__footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
}

.menu__list {
  display: grid;
}

.menu__link {
  display: flex;
  align-items: baseline;
  gap: var(--space-4);
  padding-block: var(--space-4);
  border-bottom: 1px solid var(--color-border-subtle);
  font-size: var(--text-3xl);
  font-weight: 600;
  letter-spacing: var(--tracking-heading);
  color: var(--color-text-secondary);
  animation: slide-in var(--duration-slow) var(--ease-out) backwards;
  animation-delay: calc(var(--index) * 60ms + 80ms);
}

.menu__link--active,
.menu__link:hover {
  color: var(--color-text-primary);
}

.menu__index {
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  color: var(--color-accent-400);
}

@keyframes slide-in {
  from {
    opacity: 0;
    transform: translateY(1rem);
  }
}
</style>
