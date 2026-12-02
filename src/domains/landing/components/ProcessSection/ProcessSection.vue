<script setup lang="ts">
import BaseContainer from '@/shared/components/layout/BaseContainer.vue'
import RevealBlock from '@/shared/components/ui/RevealBlock.vue'
import SectionHeader from '@/shared/components/ui/SectionHeader.vue'
import { processSteps } from '../../constants/process'
import { SECTION_ID } from '../../constants/section-ids'

const REVEAL_STAGGER_MS = 90
</script>

<template>
  <section :id="SECTION_ID.process" class="section" aria-labelledby="process-title">
    <BaseContainer class="process">
      <RevealBlock>
        <SectionHeader
          eyebrow="04 — Process"
          heading-id="process-title"
          description="A disciplined path from first question to continuous evolution."
        >
          <span class="text-gradient">From intent to</span>
          <span class="text-serif text-accent"> intelligence.</span>
        </SectionHeader>
      </RevealBlock>

      <ol class="process__steps">
        <RevealBlock
          v-for="(step, index) in processSteps"
          :key="step.title"
          tag="li"
          class="step"
          :delay="index * REVEAL_STAGGER_MS"
        >
          <span class="step__marker">{{ index + 1 }}</span>
          <h3 class="step__title">{{ step.title }}</h3>
          <p class="step__description">{{ step.description }}</p>
        </RevealBlock>
      </ol>
    </BaseContainer>
  </section>
</template>

<style scoped>
.process {
  display: grid;
  gap: var(--space-8);
}

.process__steps {
  display: grid;
  gap: var(--space-6);
  counter-reset: step;
}

.step {
  position: relative;
  display: grid;
  gap: var(--space-2);
  padding-left: var(--space-8);
}

.step::before {
  content: '';
  position: absolute;
  top: 2.5rem;
  bottom: calc(var(--space-6) * -1);
  left: 1.1rem;
  width: 1px;
  background: linear-gradient(var(--color-border-default), transparent);
}

.step:last-child::before {
  display: none;
}

.step__marker {
  position: absolute;
  top: 0;
  left: 0;
  display: grid;
  place-items: center;
  width: 2.25rem;
  height: 2.25rem;
  border: 1px solid var(--color-border-strong);
  border-radius: 50%;
  background: var(--color-surface-1);
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  color: var(--color-accent-400);
}

.step__title {
  padding-top: 0.3rem;
  font-size: var(--text-xl);
}

.step__description {
  max-width: 28rem;
  color: var(--color-text-secondary);
}

@media (min-width: 64rem) {
  .process__steps {
    grid-template-columns: repeat(5, 1fr);
    gap: var(--space-5);
  }

  .step {
    padding: var(--space-8) 0 0;
  }

  .step::before {
    top: 1.1rem;
    right: calc(var(--space-5) * -1);
    bottom: auto;
    left: 2.25rem;
    width: auto;
    height: 1px;
    background: linear-gradient(90deg, var(--color-border-default), transparent);
  }

  .step__title {
    padding-top: 0;
  }
}
</style>
