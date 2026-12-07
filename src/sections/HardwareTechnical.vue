<script setup lang="ts">
import { HARDWARE_PAGE } from '@/content'
import { useI18n } from '@/composables/useI18n'
import SectionHead from '@/components/SectionHead.vue'
import HardwareDiagram from '@/components/HardwareDiagram.vue'

const { t } = useI18n()
const copy = HARDWARE_PAGE.technical
const diagram = HARDWARE_PAGE.diagram
</script>

<template>
  <section id="technical" class="section">
    <div class="shell">
      <SectionHead :num="copy.num" :kicker="copy.kicker" :title="copy.title" :aside="copy.aside" />

      <figure class="hw-figure">
        <div class="hw-figure__plate">
          <HardwareDiagram />
        </div>
        <figcaption>
          <span>{{ t(diagram.caption) }}</span>
          <span>{{ diagram.meta }}</span>
        </figcaption>
      </figure>

      <div class="hw-split">
        <div class="hw-prose">
          <p v-for="paragraph in copy.body" :key="paragraph.en">{{ t(paragraph) }}</p>
        </div>

        <dl class="hw-specs">
          <div v-for="spec in copy.specs" :key="spec.label.en">
            <dt>{{ t(spec.label) }}</dt>
            <dd>{{ t(spec.value) }}</dd>
          </div>
        </dl>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hw-figure {
  margin: 0 0 clamp(1.6rem, 3.4vw, 2.6rem);
}

.hw-figure__plate {
  padding: clamp(1.1rem, 2.6vw, 2rem);
  border: 1px solid var(--line);
  background: var(--surface);
}

.hw-figure figcaption {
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

.hw-split {
  display: grid;
  grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.05fr);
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

.hw-specs {
  margin: 0;
}

.hw-specs > div {
  display: grid;
  grid-template-columns: 7.5rem minmax(0, 1fr);
  gap: 0.2rem 1rem;
  padding-block: 0.7rem;
  border-top: 1px solid var(--line);
}

.hw-specs > div:last-child {
  border-bottom: 1px solid var(--line);
}

.hw-specs dt {
  padding-top: 0.15rem;
  font-family: var(--ff-mono);
  font-size: 0.58rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--ink-mute);
}

.hw-specs dd {
  margin: 0;
  font-size: 0.92rem;
  line-height: 1.5;
  color: var(--ink);
}

@media (max-width: 860px) {
  .hw-split {
    grid-template-columns: minmax(0, 1fr);
    gap: 1.7rem;
  }
}

@media (max-width: 560px) {
  .hw-specs > div {
    grid-template-columns: minmax(0, 1fr);
    gap: 0.25rem;
  }
}
</style>
