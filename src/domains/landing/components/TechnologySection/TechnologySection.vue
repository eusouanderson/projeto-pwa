<script setup lang="ts">
import BaseContainer from '@/shared/components/layout/BaseContainer.vue'
import RevealBlock from '@/shared/components/ui/RevealBlock.vue'
import BaseCodeBlock from '@/shared/components/ui/BaseCodeBlock.vue'
import { useLandingContent } from '../../composables/useLandingContent'
import { SECTION_ID } from '../../constants/section-ids'
import { TECHNOLOGY_SNIPPET } from '../../constants/technology-snippet'
import SectionHeading from '../SectionHeading/SectionHeading.vue'
import TechnologyItem from './TechnologyItem.vue'

const REVEAL_STAGGER_MS = 70

const { content } = useLandingContent()
</script>

<template>
  <section
    :id="SECTION_ID.technology"
    class="section technology"
    aria-labelledby="technology-title"
  >
    <BaseContainer class="technology__inner">
      <RevealBlock>
        <SectionHeading heading-id="technology-title" :heading="content.technology.heading" />
      </RevealBlock>

      <ul class="technology__list">
        <RevealBlock
          v-for="(technology, index) in content.technology.items"
          :key="technology.id"
          tag="li"
          :delay="index * REVEAL_STAGGER_MS"
        >
          <TechnologyItem :technology="technology" :index="index" />
        </RevealBlock>
      </ul>

      <RevealBlock class="technology__code">
        <BaseCodeBlock
          :code="TECHNOLOGY_SNIPPET.code"
          :filename="TECHNOLOGY_SNIPPET.filename"
          :copy-label="content.ui.copy"
          :copied-label="content.ui.copied"
        />
      </RevealBlock>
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

.technology__code {
  max-width: 40rem;
}

.technology__list {
  border-bottom: 1px solid var(--color-border-subtle);
}
</style>
