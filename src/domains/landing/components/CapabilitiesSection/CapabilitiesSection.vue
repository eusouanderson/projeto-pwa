<script setup lang="ts">
import BaseContainer from '@/shared/components/layout/BaseContainer.vue'
import RevealBlock from '@/shared/components/ui/RevealBlock.vue'
import SectionHeader from '@/shared/components/ui/SectionHeader.vue'
import { capabilities } from '../../constants/capabilities'
import { SECTION_ID } from '../../constants/section-ids'
import CapabilityCard from './CapabilityCard.vue'

const REVEAL_STAGGER_MS = 80
</script>

<template>
  <section :id="SECTION_ID.capabilities" class="section" aria-labelledby="capabilities-title">
    <BaseContainer class="capabilities">
      <RevealBlock>
        <SectionHeader
          eyebrow="02 — Capabilities"
          heading-id="capabilities-title"
          description="Six disciplines, one standard of excellence. Each engineered to strengthen the others."
        >
          <span class="text-gradient">Built for what</span>
          <span class="text-serif text-accent"> comes next.</span>
        </SectionHeader>
      </RevealBlock>

      <ul class="capabilities__grid">
        <RevealBlock
          v-for="(capability, index) in capabilities"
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
