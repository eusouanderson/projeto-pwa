<script setup lang="ts">
import BaseContainer from '@/shared/components/layout/BaseContainer.vue'
import RevealBlock from '@/shared/components/ui/RevealBlock.vue'
import { useLandingContent } from '../../composables/useLandingContent'
import SectionHeading from '../SectionHeading/SectionHeading.vue'
import { SECTION_ID } from '../../constants/section-ids'
import CapabilityCard from './CapabilityCard.vue'

const REVEAL_STAGGER_MS = 80

const { content } = useLandingContent()
</script>

<template>
  <section :id="SECTION_ID.capabilities" class="section" aria-labelledby="capabilities-title">
    <BaseContainer class="capabilities">
      <RevealBlock>
        <SectionHeading heading-id="capabilities-title" :heading="content.capabilities.heading" />
      </RevealBlock>

      <ul class="capabilities__grid">
        <RevealBlock
          v-for="(capability, index) in content.capabilities.items"
          :key="capability.id"
          tag="li"
          :delay="(index % 3) * REVEAL_STAGGER_MS"
        >
          <CapabilityCard :capability="capability" :index="index" />
        </RevealBlock>
      </ul>
    </BaseContainer>
  </section>
</template>

<style scoped>
.capabilities {
  display: grid;
  gap: var(--space-8);
}

.capabilities__grid {
  display: grid;
  gap: var(--space-4);
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 20rem), 1fr));
}

@media (min-width: 64rem) {
  .capabilities__grid {
    grid-template-columns: repeat(3, 1fr);
  }
}
</style>
