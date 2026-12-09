<script setup lang="ts">
import { withBase } from 'vuepress/client'
import HomeIcon from './HomeIcon.vue'
import { pages } from '../../data/navigation'
import { manuals } from '../../data/home'
</script>

<template>
  <section id="documentation" class="crystal-section home-docs" aria-labelledby="documentation-title">
    <header class="crystal-section-head">
      <p class="crystal-kicker">Documentation</p>
      <div class="crystal-head-row">
        <h2 id="documentation-title">A manual for every stage</h2>
        <a class="crystal-text-link" :href="withBase(pages.documentation)">
          Documentation overview <span aria-hidden="true">↗</span>
        </a>
      </div>
      <p>
        Written guides take you from the bundled example to custom materials, reconstruction workflows and
        the source tree. Several manuals are available in English and Chinese.
      </p>
    </header>

    <div class="doc-grid">
      <article v-for="manual in manuals" :key="manual.title" class="doc-card crystal-reveal">
        <span class="doc-top">
          <span class="doc-icon"><HomeIcon :paths="manual.icon" :size="20" /></span>
          <span class="doc-group">{{ manual.group }}</span>
        </span>
        <h3><a :href="withBase(manual.href)">{{ manual.title }}</a></h3>
        <p>{{ manual.description }}</p>
        <p class="doc-links">
          <a :href="withBase(manual.href)">Read <span aria-hidden="true">→</span></a>
          <a v-if="manual.hrefZh" :href="withBase(manual.hrefZh)" lang="zh-CN" hreflang="zh-CN">简体中文</a>
        </p>
      </article>
    </div>
  </section>
</template>

<style scoped>
.home-docs { scroll-margin-top: 84px; }
.doc-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}
.doc-card {
  display: grid;
  gap: 9px;
  align-content: start;
  padding: clamp(17px, 2.2vw, 24px);
  border: 1px solid var(--cr-line);
  border-radius: 16px;
  background: var(--cr-card);
  transition: border-color .25s ease, transform .25s ease;
}
.doc-card:hover { border-color: var(--cr-line-strong); transform: translateY(-3px); }
.doc-top { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
.doc-icon {
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border-radius: 10px;
  background: color-mix(in srgb, var(--cr-accent) 12%, transparent);
  color: var(--cr-accent);
}
.doc-group {
  color: var(--cr-dim);
  font-family: var(--cr-mono);
  font-size: .69rem;
  font-weight: 600;
  letter-spacing: .1em;
  text-transform: uppercase;
}
.doc-card h3 { font-size: 1.05rem; line-height: 1.32; }
.doc-card h3 a { color: var(--cr-ink); }
.doc-card h3 a:hover { color: var(--cr-accent); }
.doc-card p { color: var(--cr-muted); font-size: .88rem; line-height: 1.58; }
.doc-links { display: flex; flex-wrap: wrap; gap: 6px 14px; margin-top: 2px; }
.doc-links a { color: var(--cr-accent); font-size: .84rem; font-weight: 650; }
.doc-links a:hover { text-decoration: underline; }

@media (max-width: 980px) {
  .doc-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 620px) {
  .doc-grid { grid-template-columns: minmax(0, 1fr); }
}
</style>
