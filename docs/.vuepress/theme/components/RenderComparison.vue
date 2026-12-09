<script setup lang="ts">
import { computed, ref, shallowRef } from 'vue'
import { withBase } from 'vuepress/client'
import { pages } from '../data/navigation'

const imageRoot = '/images/Research_Field/volume-surface_hybrid_rendering'
const scenes = [
  {
    name: 'Cornell box',
    shaded: 'Image-01.png',
    structure: 'Image-02.png',
    caption: 'The same head volume in a Cornell box. The wireframe shows how the volume sits inside the surrounding geometry.',
  },
  {
    name: 'Outdoor scene',
    shaded: 'Image-03.png',
    structure: 'Image-04.png',
    caption: 'The outdoor scene combines surface models with a volume. The wireframe shows the extent of the volume.',
  },
] as const

const scene = shallowRef<(typeof scenes)[number]>(scenes[0])
const split = ref(58)
const clip = computed(() => 'inset(0 0 0 ' + split.value + '%)')
</script>

<template>
  <section id="rendering-comparison" class="render-comparison" aria-labelledby="render-comparison-title">
    <div class="render-copy">
      <p class="crystal-kicker">Interactive</p>
      <h2 id="render-comparison-title">One scene, two ways to see it</h2>
      <p>Slide between the finished image and its structural view. Both are rendered in Crystal.</p>
      <div class="render-scenes" role="group" aria-label="Comparison scene">
        <button v-for="option in scenes" :key="option.name" type="button"
          :aria-pressed="scene === option" @click="scene = option">{{ option.name }}</button>
      </div>
      <p id="render-description" class="render-description" aria-live="polite">{{ scene.caption }}</p>
      <a class="crystal-text-link" :href="withBase(pages.rendering)">Explore volume rendering <span aria-hidden="true">↗</span></a>
    </div>

    <figure class="render-figure">
      <div class="render-stage" role="img" :aria-label="scene.name + ': shaded rendering and structural view'">
        <img :src="withBase(imageRoot + '/' + scene.shaded)" alt="" loading="lazy" decoding="async" />
        <img :src="withBase(imageRoot + '/' + scene.structure)" alt="" loading="lazy" decoding="async"
          class="render-overlay" :style="{ clipPath: clip }" />
        <span class="render-divider" :style="{ left: split + '%' }" aria-hidden="true"></span>
      </div>
      <figcaption class="render-slider">
        <span aria-hidden="true">Shaded view</span>
        <input v-model.number="split" type="range" min="0" max="100"
          aria-label="Rendering comparison split" aria-describedby="render-description"
          :aria-valuetext="split + '% shaded view and ' + (100 - split) + '% structural view'" />
        <span aria-hidden="true">Structural view</span>
      </figcaption>
    </figure>
  </section>
</template>

<style scoped>
.render-comparison {
  display: grid;
  grid-template-columns: minmax(0, .85fr) minmax(0, 1.15fr);
  align-items: center;
  gap: clamp(24px, 5vw, 74px);
  padding: clamp(20px, 5vw, 56px);
  scroll-margin-top: 84px;
  color: var(--cr-ink);
  background:
    radial-gradient(ellipse at 16% 0%, color-mix(in srgb, var(--cr-accent) 24%, transparent), transparent 62%),
    radial-gradient(ellipse at 100% 100%, color-mix(in srgb, var(--cr-accent-2) 22%, transparent), transparent 58%),
    var(--cr-bg-2);
  border: 1px solid var(--cr-line);
  border-radius: 22px;
}
.render-copy { display: grid; gap: 15px; justify-items: start; }
.render-copy h2 { font-size: clamp(1.85rem, 4vw, 3.35rem); line-height: 1.08; }
.render-copy p { color: var(--cr-muted); line-height: 1.62; }
.render-copy .crystal-kicker { color: var(--cr-accent); }
.render-copy .render-description { font-size: .9rem; }
.render-scenes { display: flex; flex-wrap: wrap; gap: 8px; }
.render-scenes button {
  padding: 8px 14px;
  min-height: 42px;
  background: color-mix(in srgb, var(--cr-ink) 5%, transparent);
  border: 1px solid var(--cr-line-strong);
  border-radius: 10px;
  color: var(--cr-ink);
  cursor: pointer;
  font: inherit;
  font-size: .9rem;
  font-weight: 650;
  transition: border-color .2s ease, background-color .2s ease;
}
.render-scenes button:hover { border-color: var(--cr-accent); background: color-mix(in srgb, var(--cr-accent) 12%, transparent); }
.render-scenes button[aria-pressed="true"] { color: var(--cr-action-text); background: var(--cr-action-fill); border-color: transparent; }
.render-comparison :is(button, input):focus-visible { outline-color: var(--cr-accent); }
.render-figure { width: min(100%, 530px); justify-self: center; }
.render-stage {
  position: relative;
  isolation: isolate;
  width: 100%;
  aspect-ratio: 1;
  overflow: hidden;
  background: var(--cr-bg-3);
  border: 1px solid var(--cr-line);
  border-radius: 14px;
}
.render-stage img { width: 100%; height: 100%; object-fit: cover; display: block; }
.render-stage .render-overlay { position: absolute; inset: 0; }
.render-divider {
  position: absolute;
  inset-block: 0;
  width: 2px;
  background: var(--cr-accent);
  box-shadow: 0 0 14px color-mix(in srgb, var(--cr-accent) 80%, transparent);
  transform: translateX(-50%);
}
.render-slider {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  width: 100%;
  align-items: center;
  gap: 10px;
  padding-top: 10px;
  color: var(--cr-muted);
  font-size: .79rem;
}
.render-slider input { width: 100%; min-width: 0; margin: 0; height: 34px; accent-color: var(--cr-accent); cursor: ew-resize; }
@media (max-width: 760px) {
  .render-comparison { grid-template-columns: minmax(0, 1fr); }
}
@media (max-width: 370px) {
  .render-slider { gap: 6px; font-size: .72rem; }
}
</style>
