<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue'
import BaseIcon from './BaseIcon.vue'

const COPIED_FEEDBACK_MS = 1800

const props = defineProps<{
  code: string
  filename: string
  copyLabel: string
  copiedLabel: string
}>()

const copied = ref(false)
let timer: number | undefined

async function copy(): Promise<void> {
  try {
    await navigator.clipboard.writeText(props.code)
    copied.value = true
    window.clearTimeout(timer)
    timer = window.setTimeout(() => (copied.value = false), COPIED_FEEDBACK_MS)
  } catch {
    copied.value = false
  }
}
onBeforeUnmount(() => window.clearTimeout(timer))
</script>

<template>
  <figure class="code">
    <figcaption class="code__bar">
      <span class="code__filename">{{ filename }}</span>
      <button class="code__copy" type="button" @click="copy">
        <BaseIcon :name="copied ? 'check' : 'copy'" :size="14" />
        <span aria-live="polite">{{ copied ? copiedLabel : copyLabel }}</span>
      </button>
    </figcaption>
    <pre class="code__pre" tabindex="0"><code>{{ code }}</code></pre>
  </figure>
</template>

<style scoped>
.code {
  border: 1px solid var(--color-border-default);
  border-radius: var(--radius-md);
  background: var(--color-surface-1);
  overflow: hidden;
}

.code__bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-2) var(--space-4);
  border-bottom: 1px solid var(--color-border-subtle);
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  color: var(--color-text-tertiary);
}

.code__copy {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  padding: 0.25rem 0.5rem;
  border-radius: var(--radius-sm);
  color: var(--color-text-secondary);
}

.code__copy:hover {
  color: var(--color-text-primary);
}

.code__pre {
  margin: 0;
  padding: var(--space-4);
  overflow-x: auto;
  font-family: var(--font-mono);
  font-size: var(--text-sm);
  line-height: 1.7;
  color: var(--color-text-secondary);
}
</style>
