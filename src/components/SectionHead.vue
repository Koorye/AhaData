<script setup lang="ts">
import type { Bi } from '@/types'
import { useI18n } from '@/composables/useI18n'

defineProps<{
  /** Section number; omit for an unnumbered block. */
  num?: string
  kicker: Bi
  title: Bi
  aside?: Bi
}>()

const { t } = useI18n()
</script>

<template>
  <header class="section__head">
    <p class="kicker section__kicker">
      <span v-if="num" class="section__num">{{ num }} /</span>
      <span>{{ t(kicker) }}</span>
    </p>
    <h2 class="section__title">{{ t(title) }}</h2>
    <div v-if="aside || $slots.aside" class="section__aside">
      <slot name="aside"><p v-if="aside">{{ t(aside) }}</p></slot>
    </div>
  </header>
</template>

<style scoped>
.section__num {
  color: var(--ink-mute);
  letter-spacing: 0.12em;
}
</style>
