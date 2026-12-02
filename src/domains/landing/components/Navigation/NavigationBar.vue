<script setup lang="ts">
import BaseButton from '@/shared/components/ui/BaseButton.vue'
import BaseContainer from '@/shared/components/layout/BaseContainer.vue'
import BaseIcon from '@/shared/components/ui/BaseIcon.vue'
import { useScrollThreshold } from '@/shared/composables/useScrollThreshold'
import { NAV_SCROLL_THRESHOLD } from '../../constants/navigation-behavior'
import { SECTION_ID } from '../../constants/section-ids'
import { useActiveSection } from '../../composables/useActiveSection'
import { useCommandPalette } from '../../composables/useCommandPalette'
import { useLandingContent } from '../../composables/useLandingContent'
import { useMobileMenu } from '../../composables/useMobileMenu'
import LanguageSwitcher from '../LanguageSwitcher/LanguageSwitcher.vue'
import NavigationCommandPalette from './NavigationCommandPalette.vue'
import NavigationMobileMenu from './NavigationMobileMenu.vue'

const MOBILE_MENU_ID = 'mobile-menu'

const { content } = useLandingContent()
const isScrolled = useScrollThreshold(NAV_SCROLL_THRESHOLD)
const activeId = useActiveSection(Object.values(SECTION_ID).filter((id) => id !== SECTION_ID.hero))
const { isOpen, close, toggle } = useMobileMenu()
const palette = useCommandPalette()
</script>

<template>
  <header class="nav" :class="{ 'nav--scrolled': isScrolled || isOpen }">
    <BaseContainer class="nav__inner">
      <a
        class="nav__brand"
        :href="`#${SECTION_ID.hero}`"
        :aria-label="content.ui.backToTop"
        @click="close"
      >
        <span class="nav__mark" aria-hidden="true" />
        {{ content.navigation.brand }}
      </a>

      <nav class="nav__links" :aria-label="content.ui.primaryNav">
        <a
          v-for="link in content.navigation.links"
          :key="link.sectionId"
          class="nav__link"
          :class="{ 'nav__link--active': activeId === link.sectionId }"
          :href="`#${link.sectionId}`"
          :aria-current="activeId === link.sectionId ? 'location' : undefined"
        >
          {{ link.label }}
        </a>
      </nav>

      <div class="nav__tools">
        <button class="nav__palette" type="button" @click="palette.open">
          <BaseIcon name="search" :size="14" />
          <span>{{ content.palette.trigger }}</span>
          <kbd>Ctrl K</kbd>
        </button>
        <LanguageSwitcher />
      </div>

      <div class="nav__cta">
        <BaseButton :href="content.navigation.cta.href">{{
          content.navigation.cta.label
        }}</BaseButton>
      </div>

      <button
        class="nav__toggle"
        type="button"
        :aria-expanded="isOpen"
        :aria-controls="MOBILE_MENU_ID"
        :aria-label="isOpen ? content.ui.closeMenu : content.ui.openMenu"
        @click="toggle"
      >
        <BaseIcon :name="isOpen ? 'close' : 'menu'" :size="22" />
      </button>
    </BaseContainer>

    <NavigationCommandPalette :open="palette.isOpen.value" @close="palette.close" />

    <!-- Teleported: the header has backdrop-filter, which would otherwise become the
         containing block of this fixed overlay and clip it to the header height. -->
    <Teleport to="body">
      <Transition name="menu-fade">
        <NavigationMobileMenu
          v-if="isOpen"
          :id="MOBILE_MENU_ID"
          :navigation="content.navigation"
          :active-id="activeId"
          :label="content.ui.mobileNav"
          @navigate="close"
        />
      </Transition>
    </Teleport>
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
.nav__cta,
.nav__palette {
  display: none;
}

.nav__tools {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  margin-left: auto;
  margin-right: var(--space-2);
}

.nav__palette {
  align-items: center;
  gap: var(--space-2);
  padding: 0.35rem 0.7rem;
  border: 1px solid var(--color-border-default);
  border-radius: var(--radius-pill);
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
  transition: color var(--duration-base) var(--ease-out);
}

.nav__palette:hover {
  color: var(--color-text-primary);
}

.nav__palette kbd {
  font-family: var(--font-mono);
  color: var(--color-text-tertiary);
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
    gap: var(--space-5);
    margin-left: var(--space-7);
  }

  .nav__palette {
    display: inline-flex;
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
