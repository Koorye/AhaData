import { computed, ref, watch } from 'vue'
import type { Bi, L } from '@/types'

/**
 * Language state.
 *
 * English is primary and ships in the HTML; Chinese is applied at runtime from
 * `content.ts`. `?lang=zh` is a real URL (the head stays English for crawlers),
 * and a toggle is remembered for the next visit.
 */
const STORAGE_KEY = 'ahadata.lang'
const lang = ref<L>('en')

function readInitial(): L {
  if (typeof window === 'undefined') return 'en'
  const q = new URLSearchParams(window.location.search).get('lang')
  if (q === 'zh' || q === 'en') return q
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (saved === 'zh' || saved === 'en') return saved
  } catch {
    /* storage unavailable */
  }
  return 'en'
}

lang.value = readInitial()

watch(
  lang,
  (value) => {
    if (typeof document === 'undefined') return
    document.documentElement.lang = value === 'zh' ? 'zh-CN' : 'en'
    try {
      window.localStorage.setItem(STORAGE_KEY, value)
    } catch {
      /* private mode: the choice lasts for the page */
    }
  },
  { immediate: true },
)

export function useI18n() {
  const t = (value: Bi): string => value[lang.value]
  const toggle = () => {
    lang.value = lang.value === 'en' ? 'zh' : 'en'
  }
  return {
    lang: computed(() => lang.value),
    isZh: computed(() => lang.value === 'zh'),
    t,
    toggle,
  }
}
