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
    <header class="crystal-section-head">
      <p class="crystal-kicker">Rendering</p>
      <div class="crystal-head-row">
        <h2 id="anatomy-title">Volume-rendered anatomy</h2>
        <a class="crystal-text-link" :href="withBase(pages.renderingGuide + '#dental-ct')">
          How to render dental CT <span aria-hidden="true">↗</span>
        </a>
      </div>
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
.anatomy-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
}
.anatomy-grid figure {
  overflow: hidden;
  border: 1px solid var(--cr-line);
  border-radius: 16px;
  background: var(--cr-card);
  transition: border-color .25s ease, transform .25s ease;
}
.anatomy-grid figure:hover { border-color: var(--cr-line-strong); transform: translateY(-3px); }
.anatomy-grid img {
  display: block;
  width: 100%;
  aspect-ratio: 1;
  object-fit: cover;
  transition: transform .5s ease;
}
.anatomy-grid figure:hover img { transform: scale(1.05); }
.anatomy-grid figcaption {
  padding: 11px 13px;
  color: var(--cr-ink);
  font-size: .875rem;
  font-weight: 620;
  line-height: 1.4;
}
@media (max-width: 700px) {
  .anatomy-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
</style>
