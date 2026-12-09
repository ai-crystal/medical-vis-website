<script setup lang="ts">
import { computed } from 'vue'
import { withBase } from 'vuepress/client'
import { publications, venues } from '../../data/home'

const featured = computed(() => publications.slice(0, 3))
const more = computed(() => publications.slice(3))
</script>

<template>
  <section id="publications" class="crystal-section home-publications" aria-labelledby="publications-title">
    <header class="crystal-section-head">
      <p class="crystal-kicker">Research</p>
      <div class="crystal-head-row">
        <h2 id="publications-title">Publications</h2>
        <span class="crystal-head-note">10 papers · 2022 – 2025</span>
      </div>
      <p>
        Realistic volume rendering, neural denoising, medical image analysis and mixed reality, published in
        the visualization and biomedical engineering venues.
      </p>
      <ul class="venue-row" aria-label="Publication venues">
        <li v-for="venue in venues" :key="venue">{{ venue }}</li>
      </ul>
    </header>

    <div class="publication-featured">
      <a
        v-for="paper in featured" :key="paper.id" class="publication-card crystal-reveal"
        :href="withBase(paper.href)"
      >
        <span class="publication-media">
          <img :src="withBase(paper.image)" alt="" loading="lazy" decoding="async" />
        </span>
        <span class="publication-body">
          <span class="publication-meta">
            <span class="publication-year">{{ paper.year }}</span>
            <span class="publication-badge">{{ paper.badge }}</span>
          </span>
          <h3>{{ paper.title }}</h3>
          <p class="publication-authors">{{ paper.authors }}</p>
          <p class="publication-venue">{{ paper.venue }} <span aria-hidden="true">↗</span></p>
        </span>
      </a>
    </div>

    <ul class="publication-list">
      <li v-for="paper in more" :key="paper.id" class="crystal-reveal">
        <a :href="withBase(paper.href)">
          <span class="publication-year">{{ paper.year }}</span>
          <span class="publication-main">
            <strong>{{ paper.title }}</strong>
            <small>{{ paper.authors }}</small>
          </span>
          <span class="publication-badge">{{ paper.badge }}</span>
          <span class="publication-arrow" aria-hidden="true">↗</span>
        </a>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.home-publications { scroll-margin-top: 84px; }
.venue-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 4px 0 0;
  padding: 0;
  list-style: none;
}
.venue-row li {
  padding: 5px 11px;
  border: 1px solid var(--cr-line);
  border-radius: 999px;
  background: var(--cr-card);
  color: var(--cr-muted);
  font-size: .8rem;
  font-weight: 600;
}
.publication-featured {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}
.publication-card {
  display: grid;
  grid-template-rows: auto 1fr;
  border: 1px solid var(--cr-line);
  border-radius: 16px;
  background: var(--cr-card);
  color: var(--cr-ink);
  overflow: hidden;
  transition: border-color .25s ease, transform .25s ease;
}
.publication-card:hover { border-color: var(--cr-line-strong); transform: translateY(-3px); }
.publication-media { display: block; overflow: hidden; background: var(--cr-bg-3); }
.publication-media img {
  display: block;
  width: 100%;
  aspect-ratio: 16 / 10;
  object-fit: cover;
  transition: transform .5s ease;
}
.publication-card:hover .publication-media img { transform: scale(1.04); }
.publication-body { display: grid; gap: 9px; align-content: start; padding: clamp(16px, 2vw, 22px); }
.publication-meta { display: flex; align-items: center; gap: 8px; }
.publication-year {
  color: var(--cr-accent);
  font-family: var(--cr-mono);
  font-size: .78rem;
  font-weight: 650;
  letter-spacing: .06em;
}
.publication-badge {
  padding: 3px 9px;
  border: 1px solid var(--cr-line);
  border-radius: 999px;
  color: var(--cr-muted);
  font-size: .72rem;
  font-weight: 650;
  white-space: nowrap;
}
.publication-card h3 { font-size: 1.03rem; line-height: 1.38; }
.publication-authors { color: var(--cr-muted); font-size: .83rem; line-height: 1.5; }
.publication-venue { color: var(--cr-dim); font-size: .8rem; line-height: 1.5; }
.publication-venue span { color: var(--cr-accent); }

.publication-list {
  display: grid;
  margin: 16px 0 0;
  padding: 0;
  list-style: none;
  border: 1px solid var(--cr-line);
  border-radius: 16px;
  background: var(--cr-card);
  overflow: hidden;
}
.publication-list li + li { border-top: 1px solid var(--cr-line); }
.publication-list a {
  display: grid;
  grid-template-columns: 56px minmax(0, 1fr) auto 20px;
  align-items: center;
  gap: 16px;
  padding: 14px clamp(14px, 2vw, 22px);
  color: var(--cr-ink);
  transition: background-color .2s ease;
}
.publication-list a:hover { background: color-mix(in srgb, var(--cr-accent) 8%, transparent); }
.publication-main { display: grid; gap: 3px; min-width: 0; }
.publication-main strong { font-size: .95rem; font-weight: 660; line-height: 1.4; }
.publication-main small { color: var(--cr-muted); font-size: .8rem; line-height: 1.45; }
.publication-arrow { color: var(--cr-accent); text-align: right; }

@media (max-width: 980px) {
  .publication-featured { grid-template-columns: minmax(0, 1fr); }
}
@media (max-width: 720px) {
  .publication-list a { grid-template-columns: 48px minmax(0, 1fr) 18px; }
  .publication-list .publication-badge { display: none; }
}
@media (max-width: 460px) {
  .publication-list a { grid-template-columns: minmax(0, 1fr) 18px; }
  .publication-list .publication-year { display: none; }
}
</style>
