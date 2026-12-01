<script setup lang="ts">
import { withBase } from 'vuepress/client'
import { pages } from '../data/navigation'

const imageRoot = '/images/Development_Manual/transfer-functions/'
const views = [
  {
    label: 'Original curve',
    file: 'dental-ns-before-detail.webp',
    alt: 'Dental CT close-up showing strong reflections on the jaw and crowns.',
  },
  {
    label: 'Pearly enamel',
    file: 'dental-ns-enamel-detail.webp',
    alt: 'The same dental CT close-up with warm gum tones and focused highlights on the tooth crowns.',
  },
]
</script>

<template>
  <section id="dental-rendering" class="crystal-section dental-study" aria-labelledby="dental-study-title">
    <header class="crystal-section-head">
      <h2 id="dental-study-title">Pearly enamel from dental CT</h2>
      <p>The same scan, camera and lighting at 2048 samples per pixel. The tuned transfer function gives the bone a fine sheen and brings out the highlights on the crowns and incisal edges.</p>
    </header>
    <div class="dental-views">
      <figure v-for="view in views" :key="view.file">
        <img :src="withBase(imageRoot + view.file)" :alt="view.alt" width="386" height="330" loading="lazy" decoding="async" />
        <figcaption>{{ view.label }}</figcaption>
      </figure>
    </div>
    <a class="crystal-text-link dental-guide" :href="withBase(pages.transferFunctionHandbook + '#dental-ct')">
      Follow the transfer function and lighting tutorial <span aria-hidden="true">↗</span>
    </a>
  </section>
</template>

<style scoped>
.dental-study { scroll-margin-top: 84px; }
.dental-study header p { margin-top: 7px; color: var(--cr-muted); line-height: 1.55; }
.dental-views { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: clamp(8px, 2vw, 16px); }
.dental-views figure { overflow: hidden; border: 1px solid var(--cr-line); border-radius: 12px; background: var(--cr-surface-fill); }
.dental-views img { display: block; width: 100%; height: auto; }
.dental-views figcaption { padding: 8px clamp(8px, 2vw, 15px); color: var(--cr-ink); font-size: .89rem; font-weight: 680; }
.dental-guide { display: inline-block; margin-top: 12px; }
</style>
