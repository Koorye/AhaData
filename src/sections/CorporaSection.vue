<script setup lang="ts">
import { DATA_HEAD, HUMAN_COIN, ROBO_COIN } from '@/content'
import { useI18n } from '@/composables/useI18n'
import SectionHead from '@/components/SectionHead.vue'
import CorpusText from '@/components/CorpusText.vue'
import RobotPlate from '@/components/RobotPlate.vue'

const { t } = useI18n()
</script>

<template>
  <section id="data" class="section data">
    <div class="shell">
      <SectionHead v-bind="DATA_HEAD" />

      <article v-reveal class="corpus">
        <CorpusText :corpus="HUMAN_COIN" />
        <figure class="corpus__figure">
          <div class="corpus__img">
            <img
              :src="HUMAN_COIN.src"
              :alt="t(HUMAN_COIN.figure.alt)"
              width="1200"
              height="630"
              loading="lazy"
            />
          </div>
          <figcaption>
            <span>{{ t(HUMAN_COIN.figure.caption) }}</span>
            <span>{{ HUMAN_COIN.figure.meta }}</span>
          </figcaption>
        </figure>
      </article>

      <article v-reveal class="corpus corpus--reverse">
        <figure class="corpus__figure">
          <RobotPlate :plate="ROBO_COIN.plate" />
          <figcaption>
            <span>{{ t(ROBO_COIN.figure.caption) }}</span>
            <span>{{ ROBO_COIN.figure.meta }}</span>
          </figcaption>
        </figure>
        <CorpusText :corpus="ROBO_COIN" />
      </article>
    </div>
  </section>
</template>

<style scoped>
.data {
  border-top: 0;
}

.corpus {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.02fr);
  gap: clamp(1.75rem, 5vw, 4.25rem);
  align-items: center;
  padding-block: clamp(2.1rem, 4.5vw, 3.25rem);
  border-top: 1px solid var(--line);
}

.corpus:first-of-type {
  padding-top: 0;
  border-top: 0;
}

.corpus__figure {
  margin: 0;
}

.corpus__img {
  overflow: hidden;
  border: 1px solid var(--line-strong);
  border-radius: var(--r-lg);
  background: var(--surface);
}

.corpus__img img {
  width: 100%;
  aspect-ratio: 1200 / 630;
  object-fit: cover;
  filter: var(--cover-filter);
  transition: transform var(--dur-4) var(--ease);
}

.corpus:hover .corpus__img img {
  transform: scale(1.015);
}

figcaption {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0.4rem 1rem;
  margin-top: 0.75rem;
  font-family: var(--ff-mono);
  font-size: 0.58rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--ink-mute);
}

.corpus--reverse .corpus__text {
  order: 2;
}

.corpus--reverse .corpus__figure {
  order: 1;
}

@media (max-width: 900px) {
  .corpus {
    grid-template-columns: minmax(0, 1fr);
    gap: 1.6rem;
    padding-block: 2rem;
  }
  .corpus--reverse .corpus__text {
    order: 0;
  }
  .corpus--reverse .corpus__figure {
    order: 1;
  }
}

@media (prefers-reduced-motion: reduce) {
  .corpus:hover .corpus__img img {
    transform: none;
  }
}
</style>
