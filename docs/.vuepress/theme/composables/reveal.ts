import { onBeforeUnmount, onMounted, type Ref } from 'vue'

/**
 * Adds `reveal-ready` to the root and `is-visible` to each `.crystal-reveal`
 * descendant once it enters the viewport. The hidden state only exists while
 * the observer runs, so the page stays readable without JavaScript and with
 * reduced motion enabled.
 */
export function useReveal(root: Ref<HTMLElement | undefined>) {
  let observer: IntersectionObserver | undefined

  onMounted(() => {
    const element = root.value
    if (!element || !('IntersectionObserver' in window)) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const targets = element.querySelectorAll<HTMLElement>('.crystal-reveal')
    if (!targets.length) return

    element.classList.add('reveal-ready')
    observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add('is-visible')
        observer?.unobserve(entry.target)
      }
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 })
    targets.forEach(target => observer?.observe(target))
  })

  onBeforeUnmount(() => observer?.disconnect())
}
