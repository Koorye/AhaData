<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { UI } from '@/content'
import { useI18n } from '@/composables/useI18n'
import SiteNav from '@/components/SiteNav.vue'
import CoverSection from '@/sections/CoverSection.vue'
import HighlightSection from '@/sections/HighlightSection.vue'
import SiteFooter from '@/sections/SiteFooter.vue'

const { t } = useI18n()
const INTRO_KEY = 'ahadata-cover-intro-seen'

function hasSeenCover() {
  try {
    return sessionStorage.getItem(INTRO_KEY) === '1'
  } catch {
    return false
  }
}

const revisit = hasSeenCover()
const ready = ref(revisit)
let scrollbarGap = 0

function onCoverReady() {
  if (ready.value) return
  ready.value = true
  document.body.style.overflow = ''
  document.body.style.paddingRight = ''
  try {
    sessionStorage.setItem(INTRO_KEY, '1')
  } catch {
    // sessionStorage can be unavailable in private contexts.
  }
}

onMounted(() => {
  if (ready.value) return
  scrollbarGap = Math.max(0, window.innerWidth - document.documentElement.clientWidth)
  document.body.style.overflow = 'hidden'
  if (scrollbarGap > 0) document.body.style.paddingRight = `${scrollbarGap}px`
})

onBeforeUnmount(() => {
  document.body.style.overflow = ''
  document.body.style.paddingRight = ''
})
</script>

<template>
  <a class="skip-link" href="#main">{{ t(UI.skip) }}</a>

  <div
    class="site"
    :class="{ 'is-loading': !ready, 'is-ready': ready }"
    :aria-busy="!ready"
  >
    <SiteNav active="home" />

    <main id="main">
      <CoverSection :ready="ready" :revisit="revisit" @ready="onCoverReady" />

      <div class="after-cover" :aria-hidden="!ready">
        <HighlightSection />
      </div>
    </main>

    <SiteFooter />
  </div>
</template>

<style>
.site.is-loading .nav,
.site.is-loading .after-cover,
.site.is-loading .footer,
.site.is-loading .skip-link {
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
}

.site .nav,
.site .after-cover,
.site .footer,
.site .skip-link {
  transition: opacity 0.65s var(--ease), visibility 0.65s var(--ease);
}
</style>
