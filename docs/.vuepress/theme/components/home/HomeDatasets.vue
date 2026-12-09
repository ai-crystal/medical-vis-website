<script setup lang="ts">
import { computed } from 'vue'
import { withBase } from 'vuepress/client'
import catalog from '../../data/volume-catalog.json'
import { pages } from '../../data/navigation'
import { datasetFacts, datasetGroups } from '../../data/home'

interface CatalogEntry {
  file: string
  name: string
  category: string
  description: string
  resolution: number[]
  spacing: number[]
  spacingUnit: string
  type: string
  bytes: number
  source?: string
}

const entries = catalog.entries as CatalogEntry[]
const featuredNames = [
  'Pandalina_brevirostris_Sylon_1b_whole_CT.inforaw',
  'Harmonia_axyridis_PP5_sample01_whole_prepupa_CT.inforaw',
  'Nemadus_microtomographicus_CT.inforaw',
  'Electrohemiphlebia_barucheli_partial_fossil_grayscale_CT.inforaw',
]
const featured = computed(() => featuredNames.flatMap(file => entries.filter(entry => entry.file === file)))
const categories: Record<string, string> = {
  insects: 'Insects',
  crustaceans: 'Crustaceans',
  plants: 'Plants',
  animals: 'Other animals',
  fossils: 'Fossils',
  references: 'Reference scans',
}
const widest = Math.max(...datasetGroups.map(group => group.count))

function pitch(spacing: number[], unit: string) {
  if (unit !== 'mm') return 'Uncalibrated'
  const values = spacing.map(value => Number((value * 1000).toFixed(4)))
  return `${values.every(value => value === values[0]) ? values[0] : values.join(' × ')} µm`
}

function size(bytes: number) {
  return bytes >= 1e9 ? `${(bytes / 1e9).toFixed(2)} GB` : `${(bytes / 1e6).toFixed(1)} MB`
}
</script>

<template>
  <section id="datasets" class="crystal-section home-datasets" aria-labelledby="datasets-title">
    <header class="crystal-section-head">
      <p class="crystal-kicker">Data</p>
      <div class="crystal-head-row">
        <h2 id="datasets-title">A volume library you can open today</h2>
        <a class="crystal-text-link" :href="withBase(pages.datasets)">
          Browse the catalog <span aria-hidden="true">↗</span>
        </a>
      </div>
      <p>
        Every volume ships as an INFORAW file with a readable header for grid, storage type, spacing and
        provenance, so a scan arrives with the metadata needed to render it correctly.
      </p>
    </header>

    <ul class="dataset-facts">
      <li v-for="fact in datasetFacts" :key="fact.label" class="crystal-reveal">
        <strong>{{ fact.value }}</strong>
        <span>{{ fact.label }}</span>
      </li>
    </ul>

    <div class="dataset-body">
      <div class="dataset-groups crystal-reveal">
        <h3>Collection by specimen group</h3>
        <ul>
          <li v-for="group in datasetGroups" :key="group.key">
            <span class="dataset-group-name">{{ group.label }}</span>
            <span class="dataset-bar" aria-hidden="true">
              <span :style="{ width: (100 * group.count / widest).toFixed(1) + '%' }"></span>
            </span>
            <span class="dataset-group-count">{{ group.count }}</span>
          </li>
        </ul>
        <div class="crystal-actions">
          <a class="crystal-button primary" :href="withBase(pages.datasets)">Open the volume library</a>
          <a class="crystal-button secondary" :href="withBase(pages.datasets) + '#public-resources'">Public datasets</a>
        </div>
      </div>

      <div class="dataset-featured">
        <article v-for="entry in featured" :key="entry.file" class="specimen-card crystal-reveal">
          <p class="specimen-category">{{ categories[entry.category] }}</p>
          <h3>{{ entry.name }}</h3>
          <dl>
            <div><dt>Grid</dt><dd>{{ entry.resolution.join(' × ') }}</dd></div>
            <div><dt>Spacing</dt><dd>{{ pitch(entry.spacing, entry.spacingUnit) }}</dd></div>
            <div><dt>File</dt><dd>{{ size(entry.bytes) }}</dd></div>
          </dl>
          <a v-if="entry.source" :href="entry.source" class="crystal-text-link">
            Source record <span aria-hidden="true">↗</span>
          </a>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.home-datasets { scroll-margin-top: 84px; }
.dataset-facts {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1px;
  margin: 0 0 16px;
  padding: 0;
  list-style: none;
  border: 1px solid var(--cr-line);
  border-radius: 16px;
  background: var(--cr-line);
  overflow: hidden;
}
.dataset-facts li { display: grid; gap: 4px; padding: clamp(15px, 2vw, 22px); background: var(--cr-bg-2); }
.dataset-facts strong {
  font-size: clamp(1.5rem, 2.6vw, 2.2rem);
  font-weight: 760;
  letter-spacing: -.04em;
  line-height: 1.1;
}
.dataset-facts span { color: var(--cr-muted); font-size: .84rem; }

.dataset-body {
  display: grid;
  grid-template-columns: minmax(0, .92fr) minmax(0, 1.08fr);
  gap: 16px;
  align-items: start;
}
.dataset-groups {
  display: grid;
  gap: 16px;
  padding: clamp(18px, 2.4vw, 26px);
  border: 1px solid var(--cr-line);
  border-radius: 16px;
  background: var(--cr-card);
}
.dataset-groups h3 { font-size: 1.08rem; }
.dataset-groups ul { display: grid; gap: 11px; margin: 0; padding: 0; list-style: none; }
.dataset-groups li {
  display: grid;
  grid-template-columns: 116px minmax(0, 1fr) 34px;
  align-items: center;
  gap: 12px;
  font-size: .86rem;
}
.dataset-group-name { color: var(--cr-ink); }
.dataset-bar { height: 8px; border-radius: 999px; background: var(--cr-bg-3); overflow: hidden; }
.dataset-bar span {
  display: block;
  height: 100%;
  border-radius: inherit;
  background: linear-gradient(90deg, var(--cr-accent), var(--cr-accent-2));
}
.dataset-group-count { color: var(--cr-muted); font-family: var(--cr-mono); font-size: .8rem; text-align: right; }

.dataset-featured { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
.specimen-card {
  display: grid;
  gap: 8px;
  align-content: start;
  padding: clamp(16px, 2vw, 22px);
  border: 1px solid var(--cr-line);
  border-radius: 16px;
  background: var(--cr-card);
  transition: border-color .25s ease, transform .25s ease;
}
.specimen-card:hover { border-color: var(--cr-line-strong); transform: translateY(-3px); }
.specimen-category {
  color: var(--cr-accent);
  font-family: var(--cr-mono);
  font-size: .7rem;
  font-weight: 600;
  letter-spacing: .1em;
  text-transform: uppercase;
}
.specimen-card h3 { font-size: 1.02rem; line-height: 1.3; }
.specimen-card dl { display: grid; gap: 3px; margin: 2px 0 0; font-size: .8rem; }
.specimen-card dl div { display: grid; grid-template-columns: 62px minmax(0, 1fr); gap: 8px; }
.specimen-card dt { color: var(--cr-dim); }
.specimen-card dd { margin: 0; color: var(--cr-muted); font-weight: 600; }

@media (max-width: 980px) {
  .dataset-body { grid-template-columns: minmax(0, 1fr); }
  .dataset-facts { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 620px) {
  .dataset-featured, .dataset-facts { grid-template-columns: minmax(0, 1fr); }
  .dataset-groups li { grid-template-columns: 96px minmax(0, 1fr) 30px; }
}
</style>
