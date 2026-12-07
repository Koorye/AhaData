<script setup lang="ts">
import PageShell from './PageShell.vue'
import CorporaSection from '@/sections/CorporaSection.vue'
import HardwareSection from '@/sections/HardwareSection.vue'
</script>

<template>
  <PageShell active="research">
    <CorporaSection />
    <HardwareSection />
  </PageShell>
</template>
