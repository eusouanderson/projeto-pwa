<script setup lang="ts">
import BaseContainer from '@/shared/components/layout/BaseContainer.vue'
import { computed } from 'vue'
import { useLandingContent } from '../../composables/useLandingContent'

const { content } = useLandingContent()
const currentYear = new Date().getFullYear()
const legal = computed(() => content.value.footer.legal.replace('{year}', String(currentYear)))
</script>

<template>
  <footer class="footer">
    <BaseContainer class="footer__inner">
      <div class="footer__brand">
        <p class="footer__logo">{{ content.navigation.brand }}</p>
        <p class="footer__tagline">{{ content.footer.tagline }}</p>
      </div>

      <nav class="footer__columns" :aria-label="content.ui.footerNav">
        <div v-for="column in content.footer.columns" :key="column.title" class="footer__column">
          <h2 class="footer__heading">{{ column.title }}</h2>
          <ul class="footer__links">
            <li v-for="link in column.links" :key="link.href">
              <a class="footer__link" :href="link.href">{{ link.label }}</a>
            </li>
          </ul>
        </div>
      </nav>

      <p class="footer__legal">
        {{ legal }}
      </p>
    </BaseContainer>
  </footer>
</template>

<style scoped>
.footer {
  padding-block: var(--space-9) var(--space-6);
  border-top: 1px solid var(--color-border-subtle);
  background: linear-gradient(180deg, var(--color-surface-0), var(--color-surface-1));
}

.footer__inner {
  display: grid;
  gap: var(--space-7);
}

.footer__logo {
  font-size: var(--text-sm);
  font-weight: 600;
  letter-spacing: 0.28em;
}

.footer__tagline {
  max-width: 22rem;
  margin-top: var(--space-3);
  color: var(--color-text-secondary);
}

.footer__columns {
  display: flex;
  gap: var(--space-9);
}

.footer__heading {
  margin-bottom: var(--space-4);
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  font-weight: 400;
  letter-spacing: var(--tracking-eyebrow);
  text-transform: uppercase;
  color: var(--color-text-tertiary);
}

.footer__links {
  display: grid;
  gap: var(--space-2);
}

.footer__link {
  color: var(--color-text-secondary);
  transition: color var(--duration-base) var(--ease-out);
}

.footer__link:hover {
  color: var(--color-text-primary);
}

.footer__legal {
  padding-top: var(--space-5);
  border-top: 1px solid var(--color-border-subtle);
  font-size: var(--text-xs);
  color: var(--color-text-tertiary);
}

@media (min-width: 48rem) {
  .footer__inner {
    grid-template-columns: 1fr auto;
  }

  .footer__legal {
    grid-column: 1 / -1;
  }
}
</style>
