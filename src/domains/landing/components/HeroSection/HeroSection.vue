<script setup lang="ts">
import { computed, ref } from 'vue'
import BaseButton from '@/shared/components/ui/BaseButton.vue'
import BaseContainer from '@/shared/components/layout/BaseContainer.vue'
import { usePointerParallax } from '@/shared/composables/usePointerParallax'
import BaseBadge from '@/shared/components/ui/BaseBadge.vue'
import { useLandingContent } from '../../composables/useLandingContent'
import { SECTION_ID } from '../../constants/section-ids'
import HeroBackdrop from './HeroBackdrop.vue'

const { content } = useLandingContent()
const hero = computed(() => content.value.hero)
const root = ref<HTMLElement | null>(null)
usePointerParallax(root)
</script>

<template>
  <section :id="SECTION_ID.hero" ref="root" class="hero" aria-labelledby="hero-title">
    <HeroBackdrop />

    <BaseContainer class="hero__inner">
      <BaseBadge class="hero__eyebrow" tone="accent" mono dot>{{ hero.eyebrow }}</BaseBadge>

      <h1 id="hero-title" class="hero__title">
        <span class="hero__line text-gradient">{{ hero.headlineLead }}</span>
        <span class="hero__line hero__line--accent"
          ><span class="text-serif text-accent">{{ hero.headlineAccent }}</span></span
        >
      </h1>

      <p class="hero__description">{{ hero.description }}</p>

      <div class="hero__actions">
        <BaseButton :href="hero.primaryCta.href" size="lg" icon="arrow-right">{{
          hero.primaryCta.label
        }}</BaseButton>
        <BaseButton :href="hero.secondaryCta.href" variant="secondary" size="lg">{{
          hero.secondaryCta.label
        }}</BaseButton>
      </div>

      <dl class="hero__stats">
        <div v-for="stat in hero.stats" :key="stat.label" class="hero__stat">
          <dt class="hero__stat-value">{{ stat.value }}</dt>
          <dd class="hero__stat-label">{{ stat.label }}</dd>
        </div>
      </dl>
    </BaseContainer>

    <a class="hero__scroll" :href="`#${SECTION_ID.philosophy}`" :aria-label="content.ui.scrollHint">
      <span class="hero__scroll-line" />
    </a>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  display: flex;
  align-items: center;
  min-height: 100dvh;
  padding-block: calc(var(--nav-height) + var(--space-8)) var(--space-9);
  isolation: isolate;
}

.hero__inner {
  position: relative;
  z-index: var(--z-content);
  display: grid;
  gap: var(--space-6);
  justify-items: start;
}

.hero__eyebrow,
.hero__line,
.hero__description,
.hero__actions,
.hero__stats {
  animation: rise var(--duration-reveal) var(--ease-out) backwards;
}

.hero__title {
  display: grid;
  max-width: 14ch;
  font-size: var(--text-display);
  line-height: var(--leading-tight);
  letter-spacing: var(--tracking-display);
  font-weight: 600;
}

.hero__line {
  animation-delay: 120ms;
}

.hero__line--accent {
  animation-delay: 240ms;
}

.hero__line--accent .text-serif {
  padding-right: 0.1em;
}

.hero__eyebrow {
  animation-delay: 0ms;
}

.hero__description {
  max-width: 36rem;
  font-size: clamp(1.05rem, 1rem + 0.4vw, 1.3rem);
  color: var(--color-text-secondary);
  animation-delay: 380ms;
}

.hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3);
  margin-top: var(--space-3);
  animation-delay: 500ms;
}

.hero__stats {
  display: grid;
  grid-template-columns: repeat(3, auto);
  gap: var(--space-6);
  margin-top: var(--space-7);
  padding-top: var(--space-5);
  border-top: 1px solid var(--color-border-subtle);
  animation-delay: 640ms;
}

.hero__stat-value {
  font-size: var(--text-2xl);
  font-weight: 600;
  letter-spacing: var(--tracking-heading);
}

.hero__stat-label {
  max-width: 11rem;
  font-size: var(--text-xs);
  line-height: 1.4;
  color: var(--color-text-tertiary);
}

@media (max-width: 40rem) {
  .hero__stats {
    grid-template-columns: 1fr;
    gap: var(--space-4);
  }
}

.hero__scroll {
  position: absolute;
  bottom: var(--space-5);
  left: 50%;
  z-index: var(--z-content);
  display: none;
  padding: var(--space-3);
}

@media (min-width: 64rem) {
  .hero__scroll {
    display: block;
  }
}

.hero__scroll-line {
  display: block;
  width: 1px;
  height: 3.5rem;
  background: linear-gradient(to bottom, var(--color-accent-400), transparent);
  transform-origin: top;
  animation: scroll-hint 2.4s var(--ease-in-out) infinite;
}

@keyframes rise {
  from {
    opacity: 0;
    transform: translateY(1.5rem);
    filter: blur(8px);
  }
}

@keyframes scroll-hint {
  0% {
    transform: scaleY(0);
  }
  50% {
    transform: scaleY(1);
  }
  100% {
    transform: scaleY(1);
    opacity: 0;
  }
}
</style>
