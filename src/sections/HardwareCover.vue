<script setup lang="ts">
/**
 * The title page of a small work: name, one paragraph, the way out, and the
 * rig drawn once in full. No cover film, no masthead-sized animation — the
 * page is a note, not a release.
 */
import { HARDWARE_PAGE } from '@/content'
import { useI18n } from '@/composables/useI18n'
import { sitePath } from '@/composables/useSitePath'

const { t } = useI18n()
const meta = HARDWARE_PAGE.meta
const shot = meta.figure
</script>

<template>
  <header class="hw-cover">
    <div class="shell">
      <p class="kicker">{{ t(meta.kicker) }}</p>
      <h1 class="hw-cover__title">{{ meta.title }}</h1>

      <div class="hw-cover__lead">
        <p class="hw-cover__lede">{{ t(meta.lede) }}</p>

        <div class="hw-cover__side">
          <div class="hw-cover__actions">
            <template v-for="action in meta.actions" :key="action.href">
              <a
                v-if="action.primary"
                class="btn btn--primary"
                :href="action.href"
                target="_blank"
                rel="noopener noreferrer"
              >
                {{ t(action.label) }}<span class="btn__arrow" aria-hidden="true">↗</span>
              </a>
              <a
                v-else
                class="tlink"
                :href="action.href"
                target="_blank"
                rel="noopener noreferrer"
              >
                {{ t(action.label) }}<span aria-hidden="true">↗</span>
              </a>
            </template>
          </div>

          <p class="hw-cover__meta">{{ t(meta.meta) }}</p>
        </div>
      </div>

      <figure class="hw-shot">
        <img :src="sitePath(shot.src)" :alt="t(shot.alt)" width="1800" height="750" />
        <figcaption>
          <span>{{ t(shot.caption) }}</span>
          <span>{{ shot.meta }}</span>
        </figcaption>
      </figure>
    </div>
  </header>
</template>

<style scoped>
.hw-cover {
  padding-block: clamp(2.1rem, 1.5rem + 2.6vw, 3.4rem) var(--section-y);
  border-bottom: 1px solid var(--line);
}

.hw-cover__title {
  margin-top: clamp(0.7rem, 1.6vw, 1.1rem);
  font-family: var(--ff-display);
  font-weight: 400;
  font-size: clamp(2.4rem, 1.7rem + 2.8vw, 3.5rem);
  letter-spacing: -0.05em;
  line-height: 1;
  color: var(--ink);
}

.hw-cover__lead {
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
  gap: clamp(1.4rem, 4vw, 3.5rem);
  align-items: start;
  margin-top: clamp(1.05rem, 2.4vw, 1.7rem);
}

.hw-cover__side {
  display: grid;
  gap: clamp(0.9rem, 2vw, 1.3rem);
  justify-items: start;
}

.hw-cover__lede {
  max-width: 34rem;
  font-size: var(--fs-lead);
  line-height: 1.65;
  color: var(--ink-soft);
}

.hw-cover__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.65rem 1.35rem;
}

.hw-cover__meta {
  font-family: var(--ff-mono);
  font-size: var(--fs-tick);
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--ink-mute);
}

.hw-shot {
  margin: clamp(1.5rem, 3.2vw, 2.5rem) 0 0;
}

.hw-shot img {
  width: 100%;
  border: 1px solid var(--line);
  background: #fff;
}

.hw-shot figcaption {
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

@media (max-width: 860px) {
  .hw-cover__lead {
    grid-template-columns: minmax(0, 1fr);
    align-items: start;
    gap: 1.35rem;
  }
}
</style>
