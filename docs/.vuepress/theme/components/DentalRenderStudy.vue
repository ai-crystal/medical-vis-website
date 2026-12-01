<script setup lang="ts">
import { withBase } from 'vuepress/client'
import { pages } from '../data/navigation'
</script>

<template>
  <section id="dental-rendering" class="crystal-section dental-showcase" aria-labelledby="dental-study-title">
    <header class="crystal-section-head dental-showcase-copy">
      <h2 id="dental-study-title">Pearly enamel from dental CT</h2>
      <p>A close-up volume rendering with translucent crown edges, warm gum tones and fine reflections on the bone.</p>
      <a class="crystal-text-link" :href="withBase(pages.renderingGuide + '#dental-ct')">
        Explore the rendering technique <span aria-hidden="true">↗</span>
      </a>
    </header>
    <img
      :src="withBase('/images/Research_Field/Realistic_Rendering/dental/dental-best-enamel.webp')"
      alt="Completed dental CT volume rendering with pearly teeth and a warm gum line."
      width="1024"
      height="872"
      loading="lazy"
      decoding="async"
    />
  </section>
</template>

<style scoped>
.dental-showcase {
  display: grid;
  grid-template-columns: minmax(0, .65fr) minmax(0, 1fr);
  align-items: center;
  gap: clamp(20px, 4.5vw, 64px);
  scroll-margin-top: 84px;
}
.dental-showcase .dental-showcase-copy { margin: 0; }
.dental-showcase-copy p { margin: .75rem 0 1rem; max-width: 42ch; color: var(--cr-muted); line-height: 1.55; }
.dental-showcase img { display: block; width: 100%; height: auto; border: 1px solid var(--cr-line); border-radius: 12px; }
@media (max-width: 680px) {
  .dental-showcase { grid-template-columns: minmax(0, 1fr); }
}
</style>
