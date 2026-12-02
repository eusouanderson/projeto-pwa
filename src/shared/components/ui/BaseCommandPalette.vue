<script setup lang="ts">
import { computed, nextTick, ref, useId, watch } from 'vue'
import BaseIcon from './BaseIcon.vue'

export interface PaletteItem {
  id: string
  label: string
  hint?: string
}
export interface PaletteGroup {
  heading: string
  items: readonly PaletteItem[]
}

const props = defineProps<{
  open: boolean
  title: string
  placeholder: string
  emptyLabel: string
  groups: readonly PaletteGroup[]
}>()
const emit = defineEmits<{ close: []; select: [id: string] }>()

const uid = useId()
const query = ref('')
const activeIndex = ref(0)
const input = ref<HTMLInputElement | null>(null)
let previouslyFocused: HTMLElement | null = null

const filteredGroups = computed(() => {
  const needle = query.value.trim().toLowerCase()
  return props.groups
    .map((group) => ({
      ...group,
      items: group.items.filter((item) => item.label.toLowerCase().includes(needle)),
    }))
    .filter((group) => group.items.length > 0)
})
const flatItems = computed(() => filteredGroups.value.flatMap((group) => group.items))
const activeId = computed(() => flatItems.value[activeIndex.value]?.id)

watch(query, () => (activeIndex.value = 0))
watch(
  () => props.open,
  async (isOpen) => {
    if (isOpen) {
      previouslyFocused =
        document.activeElement instanceof HTMLElement ? document.activeElement : null
      query.value = ''
      activeIndex.value = 0
      await nextTick()
      input.value?.focus()
    } else {
      previouslyFocused?.focus()
    }
  },
)

function choose(id: string): void {
  emit('select', id)
  emit('close')
}

function onKeydown(event: KeyboardEvent): void {
  const count = flatItems.value.length
  if (event.key === 'Escape') {
    event.preventDefault()
    emit('close')
  } else if (event.key === 'ArrowDown' && count) {
    event.preventDefault()
    activeIndex.value = (activeIndex.value + 1) % count
  } else if (event.key === 'ArrowUp' && count) {
    event.preventDefault()
    activeIndex.value = (activeIndex.value - 1 + count) % count
  } else if (event.key === 'Enter' && activeId.value) {
    event.preventDefault()
    choose(activeId.value)
  } else if (event.key === 'Tab') {
    event.preventDefault() // keep focus inside the dialog
  }
}
</script>

<template>
  <Teleport to="body">
    <Transition name="palette">
      <div v-if="open" class="palette" @keydown="onKeydown">
        <div class="palette__scrim" @click="emit('close')" />
        <div class="palette__dialog" role="dialog" aria-modal="true" :aria-label="title">
          <div class="palette__search">
            <BaseIcon name="search" :size="18" />
            <input
              ref="input"
              v-model="query"
              class="palette__input"
              type="text"
              role="combobox"
              autocomplete="off"
              spellcheck="false"
              aria-expanded="true"
              :aria-controls="`${uid}-list`"
              :aria-activedescendant="activeId ? `${uid}-${activeId}` : undefined"
              :placeholder="placeholder"
              :aria-label="placeholder"
            />
            <kbd class="palette__kbd">Esc</kbd>
          </div>

          <div :id="`${uid}-list`" class="palette__list" role="listbox" :aria-label="title">
            <p v-if="!flatItems.length" class="palette__empty">{{ emptyLabel }}</p>
            <template v-for="group in filteredGroups" :key="group.heading">
              <p class="palette__heading" role="presentation">{{ group.heading }}</p>
              <button
                v-for="item in group.items"
                :id="`${uid}-${item.id}`"
                :key="item.id"
                type="button"
                role="option"
                tabindex="-1"
                class="palette__item"
                :class="{ 'palette__item--active': item.id === activeId }"
                :aria-selected="item.id === activeId"
                @pointermove="activeIndex = flatItems.findIndex((i) => i.id === item.id)"
                @click="choose(item.id)"
              >
                <span>{{ item.label }}</span>
                <span v-if="item.hint" class="palette__hint">{{ item.hint }}</span>
              </button>
            </template>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.palette {
  position: fixed;
  inset: 0;
  z-index: calc(var(--z-overlay) + 10);
  display: grid;
  justify-items: center;
  align-items: start;
  padding: min(16vh, 8rem) var(--space-4) var(--space-4);
}

.palette__scrim {
  position: absolute;
  inset: 0;
  background: rgb(5 5 8 / 0.7);
  backdrop-filter: blur(6px);
}

.palette__dialog {
  position: relative;
  width: min(100%, 36rem);
  border: 1px solid var(--color-border-default);
  border-radius: var(--radius-lg);
  background: var(--color-surface-1);
  box-shadow: var(--shadow-lg), var(--shadow-glow);
  overflow: hidden;
}

.palette__search {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-4) var(--space-5);
  border-bottom: 1px solid var(--color-border-subtle);
  color: var(--color-text-tertiary);
}

.palette__input {
  flex: 1;
  min-width: 0;
  border: 0;
  background: transparent;
  outline: none;
  color: var(--color-text-primary);
  font-size: var(--text-base);
}

.palette__kbd {
  padding: 0.1rem 0.4rem;
  border: 1px solid var(--color-border-default);
  border-radius: var(--radius-sm);
  font-family: var(--font-mono);
  font-size: var(--text-xs);
}

.palette__list {
  max-height: 20rem;
  padding: var(--space-2);
  overflow-y: auto;
}

.palette__heading {
  padding: var(--space-3) var(--space-3) var(--space-1);
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  letter-spacing: var(--tracking-eyebrow);
  text-transform: uppercase;
  color: var(--color-text-tertiary);
}

.palette__empty {
  padding: var(--space-6);
  text-align: center;
  color: var(--color-text-tertiary);
}

.palette__item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: var(--space-3);
  border-radius: var(--radius-sm);
  text-align: left;
  color: var(--color-text-secondary);
}

.palette__item--active {
  background: rgb(109 124 255 / 0.14);
  color: var(--color-text-primary);
}

.palette__hint {
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  color: var(--color-text-tertiary);
}

.palette-enter-active,
.palette-leave-active {
  transition: opacity var(--duration-base) var(--ease-out);
}

.palette-enter-active .palette__dialog,
.palette-leave-active .palette__dialog {
  transition: transform var(--duration-base) var(--ease-out);
}

.palette-enter-from,
.palette-leave-to {
  opacity: 0;
}

.palette-enter-from .palette__dialog,
.palette-leave-to .palette__dialog {
  transform: translateY(-0.75rem) scale(0.98);
}
</style>
