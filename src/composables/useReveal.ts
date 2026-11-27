import { onBeforeUnmount, onMounted, ref, type Ref } from 'vue'

/**
 * Reveal-on-scroll.
 *
 * One observer per page region: `v-reveal` registers a node, the shared
 * observer adds `is-in` once and unobserves it. If IntersectionObserver is
 * unavailable (or motion is reduced) the content is shown immediately — the
 * animation must never be the reason something is missing.
 */
const registry = new WeakMap<Element, (value: boolean) => void>()
let shared: IntersectionObserver | null = null

function reduced(): boolean {
  return typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function sharedObserver(): IntersectionObserver {
  if (!shared) {
    shared = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          registry.get(entry.target)?.(true)
          registry.delete(entry.target)
          shared?.unobserve(entry.target)
        }
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.06 },
    )
  }
  return shared
}

export const vReveal = {
  mounted(node: HTMLElement, binding: { value?: number }) {
    node.classList.add('reveal')
    if (typeof binding.value === 'number') {
      node.style.setProperty('--reveal-delay', `${binding.value}ms`)
    }
    if (reduced() || !('IntersectionObserver' in window)) {
      node.classList.add('is-in')
      return
    }
    registry.set(node, () => node.classList.add('is-in'))
    sharedObserver().observe(node)
  },
  unmounted(node: HTMLElement) {
    registry.delete(node)
    shared?.unobserve(node)
  },
}

/** Element-level one-shot visibility, for anything that needs to know. */
export function useInView<T extends Element>(opts: { margin?: string; threshold?: number } = {}) {
  const el = ref<T | null>(null) as Ref<T | null>
  const shown = ref(false)
  let io: IntersectionObserver | null = null

  onMounted(() => {
    const node = el.value
    if (!node || !('IntersectionObserver' in window)) {
      shown.value = true
      return
    }
    io = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          shown.value = true
          io?.disconnect()
        }
      },
      {
        rootMargin: opts.margin ?? '0px 0px -12% 0px',
        threshold: opts.threshold ?? 0.05,
      },
    )
    io.observe(node)
  })

  onBeforeUnmount(() => io?.disconnect())

  return { el, shown }
}
