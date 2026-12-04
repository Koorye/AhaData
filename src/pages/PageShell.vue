<script setup lang="ts">
import { UI } from '@/content'
import { useI18n } from '@/composables/useI18n'
import SiteNav from '@/components/SiteNav.vue'
import SiteFooter from '@/sections/SiteFooter.vue'

defineProps<{ active: string }>()
const { t } = useI18n()
</script>

<template>
  <div class="page-shell">
    <a class="skip-link" href="#main">{{ t(UI.skip) }}</a>
    <SiteNav :active="active" />
    <main id="main" class="page-main">
      <slot />
    </main>
    <SiteFooter />
  </div>
</template>

<style scoped>
.page-shell {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.page-main {
  flex: 1;
}
</style>
