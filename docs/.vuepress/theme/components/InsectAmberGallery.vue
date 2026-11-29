<script setup lang="ts">
import { withBase } from 'vuepress/client'
import { featuredInsectAmber, insectAmber } from '../data/insectAmber'

defineProps<{ featured?: boolean }>()

const imageUrl = (stem: string) => withBase('/images/Material_Studies/Insect_Amber/' + stem + '.webp')
const finish = (stem: string) => stem.split('-').slice(2).join(' · ')
</script>

<template>
  <div class="insect-amber-grid">
    <figure v-for="study in featured ? featuredInsectAmber : insectAmber" :key="study.stem">
      <a :href="imageUrl(study.stem)">
        <img
          :src="imageUrl(study.stem)" :alt="study.specimen + ' in amber, ' + finish(study.stem)"
          width="1024" height="1024" loading="lazy" decoding="async"
        />
      </a>
      <figcaption>
        {{ study.specimen }}
        <span>{{ finish(study.stem) }}</span>
      </figcaption>
    </figure>
  </div>
</template>

<style scoped>
.insect-amber-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: clamp(9px, 2vw, 16px); }
.insect-amber-grid figure { margin: 0; overflow: hidden; border: 1px solid var(--cr-line); border-radius: 12px; background: var(--cr-surface-fill); }
.insect-amber-grid a, .insect-amber-grid img { display: block; }
.insect-amber-grid a:focus-visible { outline: 3px solid var(--cr-accent); outline-offset: -4px; }
.insect-amber-grid img { width: 100%; height: auto; aspect-ratio: 1; }
.insect-amber-grid figcaption { padding: 9px 10px; color: var(--cr-ink); font-size: .86rem; font-weight: 650; line-height: 1.4; }
.insect-amber-grid figcaption span { display: block; margin-top: .15rem; color: var(--cr-muted); font-size: .83rem; font-weight: 400; }
@media (max-width: 760px) {
  .insect-amber-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
</style>
