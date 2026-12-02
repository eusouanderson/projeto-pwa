<script setup lang="ts">
import CapabilitiesSection from '../components/CapabilitiesSection/CapabilitiesSection.vue'
import SiteFooter from '../components/Footer/SiteFooter.vue'
import HeroSection from '../components/HeroSection/HeroSection.vue'
import NavigationBar from '../components/Navigation/NavigationBar.vue'
import PhilosophySection from '../components/PhilosophySection/PhilosophySection.vue'
import ProcessSection from '../components/ProcessSection/ProcessSection.vue'
import TechnologySection from '../components/TechnologySection/TechnologySection.vue'
</script>

<template>
  <a class="skip-link" href="#philosophy">Skip to content</a>
  <NavigationBar />
  <main>
    <HeroSection />
    <PhilosophySection />
    <CapabilitiesSection />
    <TechnologySection />
    <ProcessSection />
  </main>
  <SiteFooter />
</template>
