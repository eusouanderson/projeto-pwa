<script setup lang="ts">
import BaseContainer from '@/shared/components/layout/BaseContainer.vue'
import RevealBlock from '@/shared/components/ui/RevealBlock.vue'
import SectionHeader from '@/shared/components/ui/SectionHeader.vue'
import { SECTION_ID } from '../../constants/section-ids'
import { technologies } from '../../constants/technologies'
import TechnologyItem from './TechnologyItem.vue'

const REVEAL_STAGGER_MS = 70
</script>

<template>
  <section
    :id="SECTION_ID.technology"
    class="section technology"
    aria-labelledby="technology-title"
  >
    <BaseContainer class="technology__inner">
      <RevealBlock>
        <SectionHeader
          eyebrow="03 — Technology"
          heading-id="technology-title"
          description="A deliberately small, deeply understood ecosystem — every tool chosen for what it makes possible."
        >
          <span class="text-gradient">The ecosystem</span>
          <span class="text-serif text-accent"> behind the craft.</span>
        </SectionHeader>
      </RevealBlock>

      <ul class="technology__list">
        <RevealBlock
          v-for="(technology, index) in technologies"
          :key="technology.id"
          tag="li"
          :delay="index * REVEAL_STAGGER_MS"
        >
          <TechnologyItem :technology="technology" :index="index" />
        </RevealBlock>
      </ul>
    </BaseContainer>
  </section>
</template>

<style scoped>
.technology::before {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(50rem 30rem at 85% 20%, rgb(109 124 255 / 0.1), transparent 70%);
  pointer-events: none;
}

.technology__inner {
  position: relative;
  display: grid;
  gap: var(--space-8);
}

.technology__list {
  border-bottom: 1px solid var(--color-border-subtle);
}
</style>
