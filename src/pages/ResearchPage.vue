<script setup lang="ts">
import PageShell from './PageShell.vue'
import CorporaSection from '@/sections/CorporaSection.vue'
import ImpactSection from '@/sections/ImpactSection.vue'
</script>

<template>
  <PageShell active="research">
    <CorporaSection />
    <ImpactSection />
  </PageShell>
</template>
