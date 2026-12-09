<script setup lang="ts">
import { ref } from 'vue'
import AnatomyShowcase from './AnatomyShowcase.vue'
import RenderComparison from './RenderComparison.vue'
import RenderGallery from './RenderGallery.vue'
import SurgicalComparison from './SurgicalComparison.vue'
import HomeCapabilities from './home/HomeCapabilities.vue'
import HomeDatasets from './home/HomeDatasets.vue'
import HomeDocumentation from './home/HomeDocumentation.vue'
import HomeFooter from './home/HomeFooter.vue'
import HomeHero from './home/HomeHero.vue'
import HomePublications from './home/HomePublications.vue'
import HomeTeam from './home/HomeTeam.vue'
import { useReveal } from '../composables/reveal'

const root = ref<HTMLElement>()
useReveal(root)
</script>

<template>
  <div ref="root" class="crystal-site crystal-home">
    <HomeHero />

    <div class="crystal-shell">
      <HomeCapabilities />
      <AnatomyShowcase />
      <RenderGallery />
      <RenderComparison class="crystal-section" />
      <SurgicalComparison />
      <HomePublications />
      <HomeDocumentation />
      <HomeDatasets />
      <HomeTeam />
    </div>

    <HomeFooter />
  </div>
</template>

<style scoped>
.crystal-home { position: relative; display: block; overflow-x: clip; }
.crystal-home::before {
  content: '';
  position: absolute;
  inset: 0 0 auto 0;
  height: 1180px;
  z-index: 0;
  pointer-events: none;
  background-image:
    linear-gradient(to right, color-mix(in srgb, var(--cr-accent) 7%, transparent) 1px, transparent 1px),
    linear-gradient(to bottom, color-mix(in srgb, var(--cr-accent) 7%, transparent) 1px, transparent 1px);
  background-size: 72px 72px;
  -webkit-mask-image: radial-gradient(ellipse 80% 100% at 50% 0%, #000 12%, transparent 86%);
  mask-image: radial-gradient(ellipse 80% 100% at 50% 0%, #000 12%, transparent 86%);
}
.crystal-home > * { position: relative; z-index: 1; }
</style>
