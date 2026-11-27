<script setup lang="ts">
import type { CorpusBase } from '@/content'
import { useI18n } from '@/composables/useI18n'

defineProps<{ corpus: CorpusBase }>()
const { t } = useI18n()
</script>

<template>
  <div class="corpus__text">
    <p class="corpus__kicker">{{ t(corpus.kicker) }}</p>
    <h3 class="corpus__name">{{ corpus.name }}</h3>
    <p class="corpus__lede">{{ t(corpus.lede) }}</p>

    <dl class="corpus__stats">
      <div v-for="stat in corpus.stats" :key="stat.value" class="corpus__stat">
        <dt>{{ t(stat.label) }}</dt>
        <dd>{{ stat.value }}</dd>
      </div>
    </dl>

    <div class="corpus__links">
      <template v-for="link in corpus.links" :key="link.href">
        <a
          v-if="link.primary"
          class="btn btn--sm btn--primary"
          :href="link.href"
          :target="link.external ? '_blank' : undefined"
          :rel="link.external ? 'noopener noreferrer' : undefined"
        >
          {{ t(link.label) }}<span class="btn__arrow" aria-hidden="true">↗</span>
        </a>
        <a
          v-else
          class="tlink"
          :href="link.href"
          :target="link.external ? '_blank' : undefined"
          :rel="link.external ? 'noopener noreferrer' : undefined"
        >
          {{ t(link.label) }}<span aria-hidden="true">↗</span>
        </a>
      </template>
    </div>
  </div>
</template>

<style scoped>
.corpus__kicker {
  font-family: var(--ff-mono);
  font-size: 0.62rem;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--ink-mute);
}

.corpus__name {
  margin-top: 0.6rem;
  font-family: var(--ff-display);
  font-size: clamp(1.9rem, 1.5rem + 1.3vw, 2.5rem);
  font-weight: 600;
  letter-spacing: -0.045em;
  line-height: 1;
  color: var(--ink);
}

.corpus__lede {
  margin-top: 1.1rem;
  max-width: 30rem;
  font-size: 0.95rem;
  line-height: 1.7;
  color: var(--ink-soft);
}

.corpus__stats {
  display: flex;
  flex-wrap: wrap;
  gap: 0.9rem 2rem;
  margin-top: 1.6rem;
}

.corpus__stat dt {
  font-family: var(--ff-mono);
  font-size: 0.56rem;
  letter-spacing: 0.13em;
  text-transform: uppercase;
  color: var(--ink-mute);
}

.corpus__stat dd {
  margin: 0.2rem 0 0;
  font-size: 1.2rem;
  font-weight: 500;
  letter-spacing: -0.015em;
  color: var(--ink);
  font-variant-numeric: tabular-nums;
}

.corpus__links {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.6rem 1.35rem;
  margin-top: 1.9rem;
}

@media (max-width: 640px) {
  .corpus__stats {
    gap: 0.9rem 1.5rem;
  }
}
</style>
