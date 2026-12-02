<script setup lang="ts">
import BaseButton from '@/shared/components/ui/BaseButton.vue'
import BaseContainer from '@/shared/components/layout/BaseContainer.vue'
import BaseIcon from '@/shared/components/ui/BaseIcon.vue'
import { useScrollThreshold } from '@/shared/composables/useScrollThreshold'
import { NAV_SCROLL_THRESHOLD, navigation } from '../../constants/navigation'
import { SECTION_ID } from '../../constants/section-ids'
import { useActiveSection } from '../../composables/useActiveSection'
import { useMobileMenu } from '../../composables/useMobileMenu'
import NavigationMobileMenu from './NavigationMobileMenu.vue'

const MOBILE_MENU_ID = 'mobile-menu'

const isScrolled = useScrollThreshold(NAV_SCROLL_THRESHOLD)
const activeId = useActiveSection(navigation.links.map((link) => link.sectionId))
const { isOpen, close, toggle } = useMobileMenu()
</script>

<template>
  <header class="nav" :class="{ 'nav--scrolled': isScrolled || isOpen }">
    <BaseContainer class="nav__inner">
      <a
        class="nav__brand"
        :href="`#${SECTION_ID.hero}`"
        aria-label="INTELLIGENT — back to top"
        @click="close"
      >
        <span class="nav__mark" aria-hidden="true" />
        {{ navigation.brand }}
      </a>

      <nav class="nav__links" aria-label="Primary">
        <a
          v-for="link in navigation.links"
          :key="link.sectionId"
          class="nav__link"
          :class="{ 'nav__link--active': activeId === link.sectionId }"
          :href="`#${link.sectionId}`"
          :aria-current="activeId === link.sectionId ? 'location' : undefined"
        >
          {{ link.label }}
        </a>
      </nav>

      <div class="nav__cta">
        <BaseButton :href="navigation.cta.href">{{ navigation.cta.label }}</BaseButton>
      </div>

      <button
        class="nav__toggle"
        type="button"
        :aria-expanded="isOpen"
        :aria-controls="MOBILE_MENU_ID"
        :aria-label="isOpen ? 'Close menu' : 'Open menu'"
        @click="toggle"
      >
        <BaseIcon :name="isOpen ? 'close' : 'menu'" :size="22" />
      </button>
    </BaseContainer>

    <Transition name="menu-fade">
      <NavigationMobileMenu
        v-if="isOpen"
        :id="MOBILE_MENU_ID"
        :navigation="navigation"
        :active-id="activeId"
        @navigate="close"
      />
    </Transition>
  </header>
</template>

<style scoped>
.nav {
  position: fixed;
  inset: 0 0 auto;
  z-index: var(--z-nav);
  height: var(--nav-height);
  border-bottom: 1px solid transparent;
  transition:
    background-color var(--duration-base) var(--ease-out),
    border-color var(--duration-base) var(--ease-out),
    backdrop-filter var(--duration-base) var(--ease-out);
}

.nav--scrolled {
  background: rgb(10 10 13 / 0.72);
  border-color: var(--color-border-subtle);
  backdrop-filter: blur(18px) saturate(140%);
}

.nav__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 100%;
}

.nav__brand {
  display: inline-flex;
  align-items: center;
  gap: var(--space-3);
  font-size: var(--text-sm);
  font-weight: 600;
  letter-spacing: 0.28em;
}

.nav__mark {
  width: 0.75rem;
  height: 0.75rem;
  border-radius: 50%;
  background: var(--gradient-accent);
  box-shadow: var(--shadow-glow);
}

.nav__links,
.nav__cta {
  display: none;
}

.nav__link {
  position: relative;
  padding: var(--space-2) 0;
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  transition: color var(--duration-base) var(--ease-out);
}

.nav__link::after {
  content: '';
  position: absolute;
  inset: auto 0 0;
  height: 1px;
  background: var(--gradient-accent);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform var(--duration-base) var(--ease-out);
}

.nav__link:hover,
.nav__link--active {
  color: var(--color-text-primary);
}

.nav__link:hover::after,
.nav__link--active::after {
  transform: scaleX(1);
}

.nav__toggle {
  display: grid;
  place-items: center;
  width: 2.75rem;
  height: 2.75rem;
  margin-right: calc(var(--space-2) * -1);
  border-radius: 50%;
}

@media (min-width: 56rem) {
  .nav__links {
    display: flex;
    gap: var(--space-6);
  }

  .nav__cta {
    display: block;
  }

  .nav__toggle {
    display: none;
  }
}

.menu-fade-enter-active,
.menu-fade-leave-active {
  transition: opacity var(--duration-base) var(--ease-out);
}

.menu-fade-enter-from,
.menu-fade-leave-to {
  opacity: 0;
}
</style>
