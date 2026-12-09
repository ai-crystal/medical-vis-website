<script setup lang="ts">
import { withBase } from 'vuepress/client'
import GaussianViewer from '../GaussianViewer.vue'
import { pages } from '../../data/navigation'
import { stats } from '../../data/home'
</script>

<template>
  <section class="home-hero" aria-labelledby="crystal-home-title">
    <div class="home-hero-glow" aria-hidden="true"></div>

    <div class="crystal-shell home-hero-grid">
      <div class="home-hero-copy">
        <p class="home-chip">
          <span class="home-chip-dot" aria-hidden="true"></span>
          Crystal · Medical 3D visualization
        </p>
        <h1 id="crystal-home-title">See beneath <span class="home-gradient">the surface.</span></h1>
        <p class="crystal-lede">
          Crystal turns medical scans into 3D scenes you can inspect: physically based volume
          rendering, segmentation, 3D Gaussian splatting and radiance fields in one research platform.
        </p>
        <div class="crystal-actions">
          <a class="crystal-button primary" href="#platform">Explore the platform <span aria-hidden="true">↓</span></a>
          <a class="crystal-button secondary" :href="withBase(pages.documentation)">Documentation</a>
          <a class="crystal-button ghost" :href="pages.source" target="_blank" rel="noopener">
            Source code <span aria-hidden="true">↗</span>
          </a>
        </div>
        <p class="home-hero-note">
          Founded at the University of Science and Technology of China · Desktop, Python and browser
        </p>
      </div>

      <div class="home-hero-stage">
        <GaussianViewer id="gaussian-viewer" compact />
      </div>
    </div>

    <ul class="crystal-shell home-stats">
      <li v-for="stat in stats" :key="stat.label" class="home-stat crystal-reveal">
        <p class="home-stat-value">{{ stat.value }}<small v-if="stat.unit">{{ stat.unit }}</small></p>
        <p class="home-stat-label">{{ stat.label }}</p>
        <p class="home-stat-note">{{ stat.note }}</p>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.home-hero { position: relative; padding-block: clamp(32px, 6vw, 76px) clamp(20px, 4vw, 44px); }
.home-hero-glow {
  position: absolute;
  inset: -120px 0 auto 0;
  height: 620px;
  pointer-events: none;
  background:
    radial-gradient(52% 68% at 20% 0%, color-mix(in srgb, var(--cr-accent) 26%, transparent), transparent 72%),
    radial-gradient(46% 60% at 82% 6%, color-mix(in srgb, var(--cr-accent-2) 24%, transparent), transparent 72%);
  filter: blur(18px);
  animation: home-glow 18s ease-in-out infinite alternate;
}
@keyframes home-glow {
  from { transform: translate3d(-1.5%, 0, 0) scale(1); opacity: .82; }
  to { transform: translate3d(1.5%, 14px, 0) scale(1.07); opacity: 1; }
}
.home-hero-grid {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1.02fr) minmax(0, 1fr);
  align-items: center;
  gap: clamp(30px, 5vw, 72px);
}
.home-hero-copy { display: grid; justify-items: start; gap: 20px; }
.home-hero-copy .crystal-actions { gap: 8px; }
.home-hero-copy .crystal-button { padding-inline: 15px; }
.home-chip {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  padding: 6px 13px;
  border: 1px solid var(--cr-line-strong);
  border-radius: 999px;
  background: color-mix(in srgb, var(--cr-accent) 10%, transparent);
  color: var(--cr-accent);
  font-family: var(--cr-mono);
  font-size: .76rem;
  font-weight: 600;
  letter-spacing: .08em;
  text-transform: uppercase;
}
.home-chip-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--cr-live);
  box-shadow: 0 0 0 4px color-mix(in srgb, var(--cr-live) 22%, transparent);
  animation: home-pulse 2.4s ease-in-out infinite;
}
@keyframes home-pulse {
  50% { box-shadow: 0 0 0 9px color-mix(in srgb, var(--cr-live) 0%, transparent); }
}
.home-hero h1 {
  font-size: clamp(3rem, 6.4vw, 5.9rem);
  line-height: 1.02;
  letter-spacing: -.055em;
}
.home-gradient {
  background: linear-gradient(100deg, var(--cr-accent) 0%, var(--cr-accent-2) 55%, var(--cr-accent-3) 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
.home-hero-note {
  color: var(--cr-dim);
  font-size: .86rem;
  line-height: 1.6;
}
.home-hero-stage { position: relative; min-width: 0; }
.home-hero-stage::before {
  content: '';
  position: absolute;
  inset: -14px;
  border-radius: 26px;
  background: linear-gradient(135deg, color-mix(in srgb, var(--cr-accent) 34%, transparent), transparent 46%, color-mix(in srgb, var(--cr-accent-2) 30%, transparent));
  filter: blur(26px);
  opacity: .7;
  pointer-events: none;
}
.home-hero-stage :deep(.gaussian-viewer) { position: relative; }

.home-stats {
  position: relative;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1px;
  margin: clamp(34px, 5vw, 62px) auto 0;
  padding: 0;
  list-style: none;
  border: 1px solid var(--cr-line);
  border-radius: 16px;
  background: var(--cr-line);
  overflow: hidden;
}
.home-stat {
  display: grid;
  gap: 5px;
  padding: clamp(16px, 2.4vw, 24px);
  background: var(--cr-bg-2);
}
.home-stat-value {
  font-size: clamp(1.9rem, 3.4vw, 2.9rem);
  font-weight: 760;
  line-height: 1.05;
  letter-spacing: -.045em;
  color: var(--cr-ink);
}
.home-stat-value small { margin-left: 3px; font-size: .5em; font-weight: 650; letter-spacing: 0; color: var(--cr-accent); }
.home-stat-label { color: var(--cr-ink); font-size: .9rem; font-weight: 650; }
.home-stat-note { color: var(--cr-dim); font-size: .78rem; line-height: 1.45; }

@media (max-width: 960px) {
  .home-hero-grid { grid-template-columns: minmax(0, 1fr); }
  .home-stats { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 520px) {
  .home-stats { grid-template-columns: minmax(0, 1fr); }
}
</style>
