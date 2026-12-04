<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { UI } from '@/content'
import { useI18n } from '@/composables/useI18n'
import SiteNav from '@/components/SiteNav.vue'
import CoverSection from '@/sections/CoverSection.vue'
import HighlightSection from '@/sections/HighlightSection.vue'
import SiteFooter from '@/sections/SiteFooter.vue'

const { t } = useI18n()
const ready = ref(false)

function onCoverReady() {
  ready.value = true
  document.body.style.overflow = ''
}

onMounted(() => {
  document.body.style.overflow = 'hidden'
})

onBeforeUnmount(() => {
  document.body.style.overflow = ''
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
      <CoverSection :ready="ready" @ready="onCoverReady" />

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
