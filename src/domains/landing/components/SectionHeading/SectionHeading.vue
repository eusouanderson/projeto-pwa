<script setup lang="ts">
import SectionHeader from '@/shared/components/ui/SectionHeader.vue'
import type { LandingContent } from '../../types/content'

defineProps<{
  headingId: string
  heading: LandingContent['capabilities']['heading']
}>()
</script>

<template>
  <SectionHeader
    :eyebrow="heading.eyebrow"
    :heading-id="headingId"
    :description="heading.description"
  >
    <span class="text-gradient">{{ heading.lead }}</span>
    <span class="text-serif text-accent">{{ heading.accent }}</span>
  </SectionHeader>
</template>
