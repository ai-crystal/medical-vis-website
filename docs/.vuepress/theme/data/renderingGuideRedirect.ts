import { onMounted, watch } from 'vue'
import { useRouter } from 'vuepress/client'
import { pages } from './navigation'

// Plume also published heading slugs alongside the stable bilingual dental-* anchors.
const formerDentalHeadings = new Set([
  '#recreate-pearly-enamel-from-dental-ct',
  '#_1-set-the-source-window-and-opacity-curve',
  '#a-open-the-tooth-gaps-with-opacity',
  '#b-give-the-bone-a-fine-sheen',
  '#c-tighten-the-crown-highlights',
  '#d-check-the-transition-into-the-tooth',
  '#_2-shape-the-highlights-with-light',
  '#_3-bring-the-close-up-closer-to-the-historical-render',
  '#settings-in-the-finished-enamel-scene',
])

function guideForBookmark(path: string, hash: string) {
  if (path === '/medical-vis/Research_Field/Realistic_Rendering_ZH.html')
    return '/medical-vis/Development_Manual/Realistic_Rendering_ZH.html'
  if (path === pages.rendering && (hash.startsWith('#dental-') || formerDentalHeadings.has(hash)))
    return pages.renderingGuide
}

export function useRenderingGuideRedirect() {
  const router = useRouter()
  // Hydrate the original page before replacing it with the bookmarked guide.
  onMounted(() => {
    watch(router.currentRoute, (route) => {
      const path = guideForBookmark(route.path, route.hash)
      if (path) void router.replace({ path, hash: route.hash, query: route.query })
    }, { immediate: true })
  })
}
