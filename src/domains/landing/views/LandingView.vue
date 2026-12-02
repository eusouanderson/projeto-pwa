<script setup lang="ts">
import { watchEffect } from 'vue'
import CapabilitiesSection from '../components/CapabilitiesSection/CapabilitiesSection.vue'
import FaqSection from '../components/FaqSection/FaqSection.vue'
import SiteFooter from '../components/Footer/SiteFooter.vue'
import HeroSection from '../components/HeroSection/HeroSection.vue'
import NavigationBar from '../components/Navigation/NavigationBar.vue'
import PhilosophySection from '../components/PhilosophySection/PhilosophySection.vue'
import ProcessSection from '../components/ProcessSection/ProcessSection.vue'
import TechnologySection from '../components/TechnologySection/TechnologySection.vue'
import { useLandingContent } from '../composables/useLandingContent'
import { SECTION_ID } from '../constants/section-ids'

const { content } = useLandingContent()

// Keep the document title and meta description in sync with the active language.
watchEffect(() => {
  document.title = content.value.meta.title
  document
    .querySelector('meta[name="description"]')
    ?.setAttribute('content', content.value.meta.description)
})
</script>

<template>
  <a class="skip-link" :href="`#${SECTION_ID.philosophy}`">{{ content.ui.skipLink }}</a>
  <NavigationBar />
  <main>
    <HeroSection />
    <PhilosophySection />
    <CapabilitiesSection />
    <TechnologySection />
    <ProcessSection />
    <FaqSection />
  </main>
  <SiteFooter />
</template>
