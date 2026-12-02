<script setup lang="ts">
import BaseToggleGroup, { type ToggleOption } from '@/shared/components/ui/BaseToggleGroup.vue'
import { useLocale } from '@/shared/composables/useLocale'
import type { Locale } from '@/shared/types/locale'
import { useLandingContent } from '../../composables/useLandingContent'
import { LANGUAGE_OPTIONS } from '../../constants/languages'

const { locale, setLocale } = useLocale()
const { content } = useLandingContent()
const options: readonly ToggleOption<Locale>[] = LANGUAGE_OPTIONS
</script>

<template>
  <BaseToggleGroup
    :model-value="locale"
    :options="options"
    :label="content.ui.languageLabel"
    @update:model-value="setLocale"
  />
</template>
