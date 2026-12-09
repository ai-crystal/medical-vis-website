<script setup lang="ts">
import { withBase } from 'vuepress/client'
import HomeIcon from './HomeIcon.vue'
import { pages } from '../../data/navigation'
import { capabilities, pipeline } from '../../data/home'
</script>

<template>
  <section id="platform" class="crystal-section home-platform" aria-labelledby="platform-title">
    <header class="crystal-section-head">
      <p class="crystal-kicker">Platform</p>
      <div class="crystal-head-row">
        <h2 id="platform-title">One platform, from scan to scene</h2>
        <a class="crystal-text-link" :href="withBase(pages.project)">Project overview <span aria-hidden="true">↗</span></a>
      </div>
      <p>
        Crystal covers the whole path from a voxel volume to an interactive 3D scene: rendering research,
        medical image analysis and the software that makes both usable.
      </p>
    </header>

    <div class="capability-grid">
      <a
        v-for="item in capabilities" :key="item.title" class="capability-card crystal-reveal"
        :href="withBase(item.href)"
      >
        <span class="capability-top">
          <span class="capability-icon"><HomeIcon :paths="item.icon" :size="22" /></span>
          <span class="capability-tag">{{ item.tag }}</span>
        </span>
        <h3>{{ item.title }} <span aria-hidden="true">↗</span></h3>
        <p>{{ item.description }}</p>
      </a>
    </div>

    <ol class="pipeline" aria-label="Crystal workflow">
      <li v-for="step in pipeline" :key="step.step" class="pipeline-step crystal-reveal">
        <span class="pipeline-index">{{ step.step }}</span>
        <h3>{{ step.title }}</h3>
        <p>{{ step.description }}</p>
      </li>
    </ol>
  </section>
</template>

<style scoped>
.home-platform { scroll-margin-top: 84px; }
.capability-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}
.capability-card {
  position: relative;
  display: grid;
  grid-template-rows: auto minmax(2.96rem, auto) 1fr;
  gap: 11px;
  align-content: start;
  padding: clamp(18px, 2.4vw, 26px);
  border: 1px solid var(--cr-line);
  border-radius: 16px;
  background: var(--cr-card);
  color: var(--cr-ink);
  overflow: hidden;
  transition: border-color .25s ease, transform .25s ease, background-color .25s ease;
}
.capability-card::after {
  content: '';
  position: absolute;
  inset: 0 0 auto 0;
  height: 1px;
  background: linear-gradient(90deg, transparent, color-mix(in srgb, var(--cr-accent) 70%, transparent), transparent);
  opacity: 0;
  transition: opacity .25s ease;
}
.capability-card:hover { border-color: var(--cr-line-strong); transform: translateY(-3px); }
.capability-card:hover::after { opacity: 1; }
.capability-top { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
.capability-icon {
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  border: 1px solid var(--cr-line-strong);
  border-radius: 12px;
  background: color-mix(in srgb, var(--cr-accent) 12%, transparent);
  color: var(--cr-accent);
}
.capability-tag {
  color: var(--cr-dim);
  font-family: var(--cr-mono);
  font-size: .7rem;
  font-weight: 600;
  letter-spacing: .1em;
  text-transform: uppercase;
}
.capability-card h3 { display: flex; justify-content: space-between; gap: 10px; font-size: 1.14rem; line-height: 1.3; }
.capability-card h3 span { color: var(--cr-accent); transition: transform .25s ease; }
.capability-card:hover h3 span { transform: translate(2px, -2px); }
.capability-card p { color: var(--cr-muted); font-size: .9rem; line-height: 1.6; }

.pipeline {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 1px;
  margin: clamp(22px, 3vw, 34px) 0 0;
  padding: 0;
  list-style: none;
  border: 1px solid var(--cr-line);
  border-radius: 16px;
  background: var(--cr-line);
  overflow: hidden;
}
.pipeline-step { display: grid; gap: 6px; padding: clamp(15px, 2vw, 22px); background: var(--cr-bg-2); }
.pipeline-index {
  color: var(--cr-accent);
  font-family: var(--cr-mono);
  font-size: .76rem;
  font-weight: 600;
  letter-spacing: .12em;
}
.pipeline-step h3 { font-size: 1.05rem; }
.pipeline-step p { color: var(--cr-muted); font-size: .84rem; line-height: 1.55; }

@media (max-width: 980px) {
  .capability-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .pipeline { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 620px) {
  .capability-grid, .pipeline { grid-template-columns: minmax(0, 1fr); }
}
</style>
