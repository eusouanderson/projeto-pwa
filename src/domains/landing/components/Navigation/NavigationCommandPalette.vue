<script setup lang="ts">
import { computed } from 'vue'
import BaseCommandPalette, {
  type PaletteGroup,
} from '@/shared/components/ui/BaseCommandPalette.vue'
import { useLocale } from '@/shared/composables/useLocale'
import { isLocale } from '@/shared/types/locale'
import { useLandingContent } from '../../composables/useLandingContent'
import { LANGUAGE_OPTIONS } from '../../constants/languages'

defineProps<{ open: boolean }>()
const emit = defineEmits<{ close: [] }>()

const LANGUAGE_PREFIX = 'lang:'
const SECTION_PREFIX = 'section:'

const { content } = useLandingContent()
const { setLocale } = useLocale()

const groups = computed<PaletteGroup[]>(() => [
  {
    heading: content.value.palette.navigateHeading,
    items: content.value.navigation.links.map((link) => ({
      id: `${SECTION_PREFIX}${link.sectionId}`,
      label: link.label,
      hint: `#${link.sectionId}`,
    })),
  },
  {
    heading: content.value.palette.languageHeading,
    items: LANGUAGE_OPTIONS.map((option) => ({
      id: `${LANGUAGE_PREFIX}${option.value}`,
      label: option.ariaLabel,
      hint: option.label,
    })),
  },
])

function onSelect(id: string): void {
  if (id.startsWith(SECTION_PREFIX)) {
    const target = document.getElementById(id.slice(SECTION_PREFIX.length))
    target?.scrollIntoView({ behavior: 'smooth' })
  } else if (id.startsWith(LANGUAGE_PREFIX)) {
    const next = id.slice(LANGUAGE_PREFIX.length)
    if (isLocale(next)) setLocale(next)
  }
}
</script>

<template>
  <BaseCommandPalette
    :open="open"
    :title="content.palette.title"
    :placeholder="content.palette.placeholder"
    :empty-label="content.palette.empty"
    :groups="groups"
    @close="emit('close')"
    @select="onSelect"
  />
</template>
