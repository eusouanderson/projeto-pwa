<script setup lang="ts">
import BaseCollapsible from '@/shared/components/ui/BaseCollapsible.vue'
import BaseContainer from '@/shared/components/layout/BaseContainer.vue'
import RevealBlock from '@/shared/components/ui/RevealBlock.vue'
import { useLandingContent } from '../../composables/useLandingContent'
import { SECTION_ID } from '../../constants/section-ids'
import SectionHeading from '../SectionHeading/SectionHeading.vue'

const { content } = useLandingContent()
</script>

<template>
  <section :id="SECTION_ID.faq" class="section" aria-labelledby="faq-title">
    <BaseContainer class="faq">
      <RevealBlock>
        <SectionHeading heading-id="faq-title" :heading="content.faq.heading" />
      </RevealBlock>

      <RevealBlock class="faq__list" :delay="100">
        <BaseCollapsible
          v-for="(item, index) in content.faq.items"
          :key="item.question"
          :title="item.question"
          :default-open="index === 0"
        >
          <p class="faq__answer">{{ item.answer }}</p>
        </BaseCollapsible>
      </RevealBlock>
    </BaseContainer>
  </section>
</template>

<style scoped>
.faq {
  display: grid;
  gap: var(--space-8);
}

.faq__list {
  max-width: 48rem;
  border-bottom: 1px solid var(--color-border-subtle);
}

.faq__answer {
  max-width: 40rem;
}

@media (min-width: 64rem) {
  .faq {
    grid-template-columns: 1fr 1.2fr;
    gap: var(--space-9);
    align-items: start;
  }
}
</style>
