<script setup lang="ts">
import type { CorpusPlate } from '@/content'
import { useI18n } from '@/composables/useI18n'

defineProps<{ plate: CorpusPlate }>()
const { t } = useI18n()
</script>

<template>
  <div class="plate">
    <span class="plate__dots" aria-hidden="true" />

    <div class="plate__top">
      <img class="plate__logo" :src="plate.logo" :alt="plate.logoAlt" />
      <p class="plate__label">{{ t(plate.label) }}</p>
    </div>

    <div class="plate__bottom">
      <p class="plate__big">
        {{ plate.big }}<span>{{ t(plate.small) }}</span>
      </p>
      <p class="plate__rows">
        <span v-for="row in plate.rows" :key="row.en">{{ t(row) }}</span>
      </p>
    </div>
  </div>
</template>

<style scoped>
.plate {
  --plate-ink: #14202b;
  --plate-soft: #55666f;
  --plate-mute: #6d7f8c;

  position: relative;
  aspect-ratio: 1200 / 630;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: clamp(1.25rem, 3vw, 2rem);
  overflow: hidden;
  border: 1px solid #dfe9f1;
  border-radius: var(--r-lg);
  background:
    radial-gradient(circle at 78% 88%, rgba(106, 159, 151, 0.16), transparent 52%),
    radial-gradient(circle at 18% 12%, #edf5fa, transparent 60%),
    #f8fbfd;
}

.plate__dots {
  position: absolute;
  inset: 0;
  background-image: radial-gradient(rgba(20, 32, 43, 0.12) 1px, transparent 1.15px);
  background-size: 17px 17px;
  mask-image: linear-gradient(180deg, rgba(0, 0, 0, 0.9), transparent 88%);
  -webkit-mask-image: linear-gradient(180deg, rgba(0, 0, 0, 0.9), transparent 88%);
  pointer-events: none;
}

.plate__top,
.plate__bottom {
  position: relative;
  z-index: 1;
}

.plate__logo {
  height: clamp(22px, 2.4vw, 30px);
  width: auto;
}

.plate__label {
  margin-top: 0.55rem;
  font-family: var(--ff-mono);
  font-size: 0.56rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--plate-mute);
}

.plate__bottom {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 0.75rem;
}

.plate__big {
  display: flex;
  flex-direction: column;
  font-size: clamp(1.5rem, 1.2rem + 0.9vw, 1.9rem);
  font-weight: 500;
  letter-spacing: -0.02em;
  color: var(--plate-ink);
  line-height: 1.05;
}

.plate__big span {
  margin-top: 0.35rem;
  font-family: var(--ff-mono);
  font-size: 0.54rem;
  font-weight: 400;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--plate-soft);
}

.plate__rows {
  display: flex;
  flex-direction: column;
  gap: 0.22rem;
  font-family: var(--ff-mono);
  font-size: 0.54rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  text-align: right;
  color: var(--plate-soft);
}
</style>
