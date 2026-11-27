<script setup lang="ts">
import { UI } from '@/content'
import { useI18n } from '@/composables/useI18n'
import SiteNav from '@/components/SiteNav.vue'
import HeroSection from '@/sections/HeroSection.vue'
import CorporaSection from '@/sections/CorporaSection.vue'
import ImpactSection from '@/sections/ImpactSection.vue'
import PeopleSection from '@/sections/PeopleSection.vue'
import PartnersSection from '@/sections/PartnersSection.vue'
import SiteFooter from '@/sections/SiteFooter.vue'

const { t } = useI18n()
</script>

<template>
  <a class="skip-link" href="#main">{{ t(UI.skip) }}</a>
  <SiteNav />

  <main id="main">
    <HeroSection />
    <CorporaSection />
    <ImpactSection />
    <PeopleSection />
    <PartnersSection />
  </main>

  <SiteFooter />
</template>
