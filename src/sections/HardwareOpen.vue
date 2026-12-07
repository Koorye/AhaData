<script setup lang="ts">
import { HARDWARE_PAGE } from '@/content'
import { useI18n } from '@/composables/useI18n'
import { sitePath } from '@/composables/useSitePath'
import SectionHead from '@/components/SectionHead.vue'

const { t } = useI18n()
const copy = HARDWARE_PAGE.open
const photo = copy.photo
</script>

<template>
  <section id="open" class="section">
    <div class="shell">
      <SectionHead :num="copy.num" :kicker="copy.kicker" :title="copy.title" :aside="copy.aside" />

      <div class="hw-open">
        <figure class="hw-open__figure">
          <div class="hw-open__media">
            <img :src="sitePath(photo.src)" :alt="t(photo.alt)" width="1200" height="800" loading="lazy" />
          </div>
          <figcaption>
            <span>{{ t(photo.caption) }}</span>
            <span>{{ photo.meta }}</span>
          </figcaption>
        </figure>

        <div class="hw-open__body">
          <div class="hw-prose">
            <p v-for="paragraph in copy.body" :key="paragraph.en">{{ t(paragraph) }}</p>
          </div>

          <ul class="hw-repos">
            <li v-for="repo in copy.repos" :key="repo.href">
              <a :href="repo.href" target="_blank" rel="noopener noreferrer">
                <span class="hw-repos__name">{{ repo.name }}<span aria-hidden="true">↗</span></span>
                <span class="hw-repos__desc">{{ t(repo.desc) }}</span>
              </a>
            </li>
          </ul>

          <div class="hw-cta">
            <a
              class="btn btn--primary"
              :href="copy.cta.primaryHref"
              target="_blank"
              rel="noopener noreferrer"
            >
              {{ t(copy.cta.primary) }}<span class="btn__arrow" aria-hidden="true">↗</span>
            </a>
            <a
              class="tlink"
              :href="copy.cta.secondaryHref"
              target="_blank"
              rel="noopener noreferrer"
            >
              {{ t(copy.cta.secondary) }}<span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hw-open {
  display: grid;
  grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
  gap: clamp(1.6rem, 5vw, 4rem);
  align-items: start;
}

.hw-open__figure {
  margin: 0;
}

.hw-open__media {
  overflow: hidden;
  background: var(--surface);
}

.hw-open__media img {
  width: 100%;
  aspect-ratio: 3 / 2;
  object-fit: cover;
  filter: var(--cover-filter);
  transition: filter var(--dur-3) var(--ease);
}

.hw-open__figure:hover .hw-open__media img {
  filter: none;
}

.hw-open figcaption {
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

.hw-open__body {
  display: grid;
  gap: 1.4rem;
}

.hw-prose {
  display: grid;
  gap: 0.95rem;
  max-width: 36rem;
}

.hw-prose p {
  font-size: 0.95rem;
  line-height: 1.75;
  color: var(--ink-body);
}

.hw-repos {
  margin: 0;
  padding: 0;
  list-style: none;
  border-top: 1px solid var(--line);
}

.hw-repos a {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.25rem 1.25rem;
  padding-block: 0.8rem;
  border-bottom: 1px solid var(--line);
  text-decoration: none;
  transition: color var(--dur-1) var(--ease);
}

.hw-repos__name {
  font-size: 0.95rem;
  font-weight: 500;
  color: var(--ink);
}

.hw-repos__name span {
  margin-left: 0.35em;
  font-size: 0.85em;
  color: var(--ink-mute);
}

.hw-repos__desc {
  font-size: 0.85rem;
  line-height: 1.5;
  color: var(--ink-soft);
}

.hw-repos a:hover .hw-repos__name {
  color: var(--c-blue);
}

.hw-cta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.65rem 1.35rem;
}

@media (max-width: 900px) {
  .hw-open {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
