<script setup lang="ts">
import { withBase } from 'vuepress/client'
import { pages } from '../data/navigation'

const dental = '/images/Research_Field/Realistic_Rendering/dental'
const anatomy = '/images/Research_Field/hyper_realistic_rendering'
const views = [
  {
    caption: 'Jaw and dentition',
    alt: 'Oblique view of the full dental arch, with ivory crowns set into the upper and lower jaw.',
    image: `${dental}/dental-pearly-jaw.webp`,
  },
  {
    caption: 'Enamel detail',
    alt: 'Warm light on the front incisors reveals fine reflections on the bone and along the cutting edges.',
    image: `${dental}/dental-best-enamel.webp`,
  },
  {
    caption: 'Ribs and vessels',
    alt: 'A frontal view of the rib cage with branching blood vessels visible below it.',
    image: `${anatomy}/ribs-and-vessels.webp`,
  },
  {
    caption: 'Fish skeleton',
    alt: 'A translucent fish in profile with its spine, ribs and fin rays visible.',
    image: `${anatomy}/fish-skeleton.webp`,
  },
]
</script>

<template>
  <section id="dental-rendering" class="crystal-section anatomy-showcase" aria-labelledby="anatomy-title">
    <header class="crystal-section-head showcase-head">
      <h2 id="anatomy-title">Volume-rendered anatomy</h2>
      <a class="crystal-text-link" :href="withBase(pages.renderingGuide + '#dental-ct')">
        How to render dental CT <span aria-hidden="true">↗</span>
      </a>
    </header>
    <div class="anatomy-grid">
      <figure v-for="view in views" :key="view.image">
        <img :src="withBase(view.image)" :alt="view.alt" loading="lazy" decoding="async" />
        <figcaption>{{ view.caption }}</figcaption>
      </figure>
    </div>
  </section>
</template>

<style scoped>
.anatomy-showcase { scroll-margin-top: 84px; }
.showcase-head { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 6px 20px; }
.anatomy-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px clamp(6px, 1vw, 12px);
}
.anatomy-grid img {
  display: block;
  width: 100%;
  aspect-ratio: 1;
  object-fit: cover;
  border-radius: 8px;
}
.anatomy-grid figcaption {
  margin-top: .4rem;
  color: var(--cr-muted);
  font-size: .875rem;
  font-weight: 600;
  line-height: 1.4;
}
@media (max-width: 700px) {
  .anatomy-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
</style>
