import { onBeforeUnmount, onMounted, ref } from 'vue'

/**
 * Which section is being read, plus overall scroll progress.
 *
 * The probe sits at 35% of the viewport rather than under the masthead, so a
 * short section still counts while its heading is at the top of the screen. The
 * hero has no nav entry, so `active` starts empty.
 */
export function useScrollSpy(ids: readonly string[]) {
  const active = ref('')
  const progress = ref(0)
  const atTop = ref(true)
  let ticking = false

  function measure() {
    ticking = false
    const probe = window.scrollY + window.innerHeight * 0.35

    let current = ''
    for (const id of ids) {
      const el = document.getElementById(id)
      if (!el) continue
      const top = el.getBoundingClientRect().top + window.scrollY
      if (top <= probe) current = id
    }
    active.value = current

    const doc = document.documentElement
    const max = doc.scrollHeight - window.innerHeight
    progress.value = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
    atTop.value = window.scrollY < 8
  }

  function onScroll() {
    if (ticking) return
    ticking = true
    requestAnimationFrame(measure)
  }

  onMounted(() => {
    measure()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
  })

  onBeforeUnmount(() => {
    window.removeEventListener('scroll', onScroll)
    window.removeEventListener('resize', onScroll)
  })

  return { active, progress, atTop }
}
