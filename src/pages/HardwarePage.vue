<script setup lang="ts">
import PageShell from './PageShell.vue'
import HardwareCover from '@/sections/HardwareCover.vue'
import HardwareConcept from '@/sections/HardwareConcept.vue'
import HardwareTechnical from '@/sections/HardwareTechnical.vue'
import HardwareOpen from '@/sections/HardwareOpen.vue'
import HardwareKit from '@/sections/HardwareKit.vue'
</script>

<template>
  <PageShell active="research">
    <HardwareCover />
    <HardwareConcept />
    <HardwareTechnical />
    <HardwareOpen />
    <HardwareKit />
  </PageShell>
</template>
