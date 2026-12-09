<script setup lang="ts">
import { withBase } from 'vuepress/client'
import { pages } from '../../data/navigation'

const manual = '/medical-vis/Development_Manual'
const research = '/medical-vis/Research_Field'

interface FooterLink {
  label: string
  href: string
  external?: boolean
}

const groups: { title: string, links: FooterLink[] }[] = [
  {
    title: 'Project',
    links: [
      { label: 'About Crystal', href: pages.about },
      { label: 'Project overview', href: pages.project },
      { label: 'Team', href: pages.team },
      { label: 'Gaussian viewer', href: '/#gaussian-viewer' },
      { label: 'Source code', href: pages.source, external: true },
    ],
  },
  {
    title: 'Research',
    links: [
      { label: 'Photo-realistic rendering', href: pages.rendering },
      { label: 'Neural rendering', href: `${research}/Neural_Rendering.html` },
      { label: 'Image analysis', href: pages.analysis },
      { label: 'Geometry processing', href: pages.geometry },
      { label: 'Publications', href: '/#publications' },
    ],
  },
  {
    title: 'Documentation',
    links: [
      { label: 'Overview', href: pages.documentation },
      { label: 'Quick start', href: `${manual}/Software_Operation.html` },
      { label: 'Transfer function handbook', href: pages.transferFunctionHandbook },
      { label: 'Architecture', href: `${manual}/Code_Structure.html` },
      { label: 'Build Crystal', href: `${manual}/Build_Crystal_Project.html` },
    ],
  },
  {
    title: 'Data',
    links: [
      { label: 'Volume library', href: pages.datasets },
      { label: 'Public datasets', href: `${pages.datasets}#public-resources` },
      { label: '3D Gaussian demo', href: '/medical-vis/Crystal_Presentations/3dgs_demo.html' },
    ],
  },
]
</script>

<template>
  <footer class="crystal-footer home-footer">
    <div class="crystal-shell home-footer-grid">
      <div class="footer-brand">
        <p class="footer-title">Crystal</p>
        <p class="footer-tagline">
          Medical 3D visualization: volume rendering, segmentation, 3D Gaussian splatting and radiance fields.
        </p>
        <a class="footer-github" :href="pages.source" target="_blank" rel="noopener">
          CrystalVis on GitHub <span aria-hidden="true">↗</span>
        </a>
      </div>

      <nav v-for="group in groups" :key="group.title" :aria-label="group.title">
        <h2>{{ group.title }}</h2>
        <ul>
          <li v-for="link in group.links" :key="link.label">
            <a
              :href="link.external ? link.href : withBase(link.href)"
              :target="link.external ? '_blank' : undefined" :rel="link.external ? 'noopener' : undefined"
            >{{ link.label }}</a>
          </li>
        </ul>
      </nav>
    </div>

    <div class="crystal-shell home-footer-bottom">
      <span>Crystal · Medical Visualization</span>
      <span>Founded at the University of Science and Technology of China</span>
    </div>
  </footer>
</template>

<style scoped>
.home-footer {
  display: block;
  margin-top: clamp(48px, 7vw, 96px);
  padding: clamp(34px, 5vw, 60px) 0 clamp(22px, 3vw, 34px);
  border-top: 1px solid var(--cr-line);
  background: linear-gradient(180deg, transparent, color-mix(in srgb, var(--cr-accent) 5%, transparent));
  color: var(--cr-muted);
}
.home-footer-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.5fr) repeat(4, minmax(0, 1fr));
  gap: clamp(22px, 3vw, 40px);
}
.footer-brand { display: grid; gap: 12px; align-content: start; }
.footer-title {
  color: var(--cr-ink);
  font-size: 1.5rem;
  font-weight: 760;
  letter-spacing: -.04em;
}
.footer-tagline { max-width: 34ch; font-size: .9rem; line-height: 1.6; }
.footer-github { color: var(--cr-accent); font-size: .88rem; font-weight: 650; }
.footer-github:hover { text-decoration: underline; }
.home-footer h2 {
  margin-bottom: 12px;
  color: var(--cr-ink);
  font-family: var(--cr-mono);
  font-size: .72rem;
  font-weight: 650;
  letter-spacing: .12em;
  text-transform: uppercase;
}
.home-footer ul { display: grid; gap: 8px; margin: 0; padding: 0; list-style: none; }
.home-footer li { margin: 0; }
.home-footer nav a { color: var(--cr-muted); font-size: .88rem; }
.home-footer nav a:hover { color: var(--cr-accent); }
.home-footer-bottom {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 8px 24px;
  margin-top: clamp(26px, 4vw, 44px);
  padding-top: 18px;
  border-top: 1px solid var(--cr-line);
  color: var(--cr-dim);
  font-size: .8rem;
}

@media (max-width: 980px) {
  .home-footer-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .footer-brand { grid-column: 1 / -1; }
}
@media (max-width: 520px) {
  .home-footer-grid { grid-template-columns: minmax(0, 1fr); }
}
</style>
