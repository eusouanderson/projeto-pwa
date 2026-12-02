<script setup lang="ts">
import BaseContainer from '@/shared/components/layout/BaseContainer.vue'
import RevealBlock from '@/shared/components/ui/RevealBlock.vue'
import BaseBlockquote from '@/shared/components/ui/BaseBlockquote.vue'
import { useLandingContent } from '../../composables/useLandingContent'
import { SECTION_ID } from '../../constants/section-ids'

const REVEAL_STAGGER_MS = 100

const { content } = useLandingContent()
</script>

<template>
  <section
    :id="SECTION_ID.philosophy"
    class="section philosophy"
    aria-labelledby="philosophy-title"
  >
    <BaseContainer class="philosophy__inner">
      <RevealBlock class="philosophy__lead">
        <p class="section__eyebrow">{{ content.philosophy.eyebrow }}</p>
        <h2 id="philosophy-title" class="philosophy__title">
          <span class="text-gradient">{{ content.philosophy.headlineLead }}</span>
          <span class="text-serif text-accent">{{ content.philosophy.headlineAccent }}</span>
        </h2>
      </RevealBlock>

      <div class="philosophy__body">
        <RevealBlock class="philosophy__statement" :delay="REVEAL_STAGGER_MS">
          <BaseBlockquote :cite="content.philosophy.statementCite">
            {{ content.philosophy.statement }}
          </BaseBlockquote>
        </RevealBlock>

        <ol class="philosophy__principles">
          <RevealBlock
            v-for="(principle, index) in content.philosophy.principles"
            :key="principle.title"
            tag="li"
            class="principle"
            :delay="index * REVEAL_STAGGER_MS"
          >
            <span class="principle__index">0{{ index + 1 }}</span>
            <div class="principle__content">
              <h3 class="principle__title">{{ principle.title }}</h3>
              <p class="principle__description">{{ principle.description }}</p>
            </div>
          </RevealBlock>
        </ol>
      </div>
    </BaseContainer>
  </section>
</template>

<style scoped>
.philosophy__inner {
  display: grid;
  gap: var(--space-8);
}

.philosophy__lead {
  display: grid;
  gap: var(--space-5);
}

.philosophy__title {
  display: grid;
  font-size: var(--text-display);
  line-height: var(--leading-tight);
  letter-spacing: var(--tracking-display);
}

.philosophy__body {
  display: grid;
  gap: var(--space-8);
}

.philosophy__statement {
  max-width: 34rem;
}

.principle {
  display: grid;
  grid-template-columns: 3rem 1fr;
  gap: var(--space-4);
  padding-block: var(--space-5);
  border-top: 1px solid var(--color-border-subtle);
}

.principle:last-child {
  border-bottom: 1px solid var(--color-border-subtle);
}

.principle__index {
  padding-top: 0.3rem;
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  color: var(--color-accent-400);
}

.principle__title {
  margin-bottom: var(--space-2);
  font-size: var(--text-xl);
}

.principle__description {
  max-width: 34rem;
  color: var(--color-text-secondary);
}

@media (min-width: 64rem) {
  .philosophy__body {
    grid-template-columns: 1fr 1.1fr;
    gap: var(--space-9);
    align-items: start;
  }

  .philosophy__statement {
    position: sticky;
    top: calc(var(--nav-height) + var(--space-7));
  }
}
</style>
