<script setup lang="ts">
import { UI } from '@/content'
import { useI18n } from '@/composables/useI18n'
import SiteNav from '@/components/SiteNav.vue'
import SloganSection from '@/sections/SloganSection.vue'
import BeliefSection from '@/sections/BeliefSection.vue'
import HighlightSection from '@/sections/HighlightSection.vue'
import SiteFooter from '@/sections/SiteFooter.vue'

const { t } = useI18n()
</script>

<template>
  <a class="skip-link" href="#main">{{ t(UI.skip) }}</a>
  <SiteNav />

  <main id="main">
    <SloganSection />
    <BeliefSection />
    <HighlightSection />
  </main>

  <SiteFooter />
</template>
