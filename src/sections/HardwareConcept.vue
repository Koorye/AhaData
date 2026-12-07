<script setup lang="ts">
import { HARDWARE_PAGE } from '@/content'
import { useI18n } from '@/composables/useI18n'
import SectionHead from '@/components/SectionHead.vue'

const { t } = useI18n()
const copy = HARDWARE_PAGE.concept
</script>

<template>
  <section id="concept" class="section">
    <div class="shell">
      <SectionHead :num="copy.num" :kicker="copy.kicker" :title="copy.title" :aside="copy.aside" />

      <div class="hw-split">
        <div class="hw-prose">
          <p v-for="paragraph in copy.body" :key="paragraph.en">{{ t(paragraph) }}</p>
        </div>

        <dl class="hw-facts">
          <div v-for="fact in copy.facts" :key="fact.key.en">
            <dt>{{ t(fact.key) }}</dt>
            <dd>{{ t(fact.value) }}</dd>
          </div>
        </dl>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hw-split {
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
  gap: clamp(1.6rem, 5vw, 4rem);
  align-items: start;
}

.hw-prose {
  display: grid;
  gap: 0.95rem;
  max-width: 34rem;
}

.hw-prose p {
  font-size: 0.95rem;
  line-height: 1.75;
  color: var(--ink-body);
}

.hw-facts {
  margin: 0;
  display: grid;
  gap: 0;
}

.hw-facts > div {
  padding-block: 0.9rem;
  border-top: 1px solid var(--line);
}

.hw-facts > div:first-child {
  padding-top: 0;
  border-top: 0;
}

.hw-facts dt {
  font-family: var(--ff-mono);
  font-size: 0.6rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--c-blue);
}

.hw-facts dd {
  margin: 0.35rem 0 0;
  font-size: 0.95rem;
  line-height: 1.6;
  color: var(--ink-soft);
}

@media (max-width: 860px) {
  .hw-split {
    grid-template-columns: minmax(0, 1fr);
    gap: 1.7rem;
  }
}
</style>
