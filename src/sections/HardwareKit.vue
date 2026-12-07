<script setup lang="ts">
/**
 * What it takes to build one, and what can be taken away.
 *
 * Two lists side by side: the bill of materials in the order it is assembled,
 * and the files this page can hand over. Targets are served from this site so
 * the page keeps working if the repository moves; installers stay on their
 * release pages, where the checksums live.
 */
import { HARDWARE_PAGE } from '@/content'
import { useI18n } from '@/composables/useI18n'
import { sitePath } from '@/composables/useSitePath'
import SectionHead from '@/components/SectionHead.vue'

const { t } = useI18n()
const copy = HARDWARE_PAGE.kit
</script>

<template>
  <section id="kit" class="section">
    <div class="shell">
      <SectionHead :num="copy.num" :kicker="copy.kicker" :title="copy.title" :aside="copy.aside" />

      <div class="kit">
        <div class="kit__col">
          <h3 class="kit__label">{{ t(copy.hardwareLabel) }}</h3>
          <dl class="kit__bom">
            <div v-for="item in copy.hardware" :key="item.name.en" class="kit__bom-row">
              <div class="kit__bom-head">
                <dt>{{ t(item.name) }}</dt>
                <span class="kit__tag">{{ t(item.tag) }}</span>
              </div>
              <dd>{{ t(item.note) }}</dd>
            </div>
          </dl>
        </div>

        <div class="kit__col">
          <h3 class="kit__label">{{ t(copy.filesLabel) }}</h3>
          <ul class="kit__files">
            <li v-for="file in copy.files" :key="file.name.en" class="kit__file">
              <div class="kit__file-main">
                <span class="kit__file-name">{{ t(file.name) }}</span>
                <span class="kit__file-meta">{{ t(file.meta) }}</span>
              </div>
              <div class="kit__file-links">
                <a
                  v-for="link in file.links"
                  :key="link.href"
                  class="kit__file-link"
                  :href="link.external ? link.href : sitePath(link.href)"
                  :download="link.external ? undefined : ''"
                  :target="link.external ? '_blank' : undefined"
                  :rel="link.external ? 'noopener noreferrer' : undefined"
                >
                  {{ t(link.label) }}<span v-if="link.size" class="kit__size">{{ link.size }}</span>
                  <span aria-hidden="true">{{ link.external ? '↗' : '↓' }}</span>
                </a>
              </div>
            </li>
          </ul>
          <p class="kit__note">{{ t(copy.note) }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.kit {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr);
  gap: clamp(1.8rem, 5vw, 4.5rem);
  align-items: start;
}

.kit__label {
  margin: 0 0 0.9rem;
  font-family: var(--ff-mono);
  font-size: 0.6rem;
  font-weight: 500;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--ink-mute);
}

/* ---- bill of materials ---- */
.kit__bom {
  margin: 0;
  border-top: 1px solid var(--line);
}

.kit__bom-row {
  padding-block: 0.8rem;
  border-bottom: 1px solid var(--line);
}

.kit__bom-head {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.25rem 1rem;
}

.kit__bom dt {
  font-size: 0.95rem;
  color: var(--ink);
}

.kit__bom dd {
  margin: 0.25rem 0 0;
  max-width: 34rem;
  font-size: 0.85rem;
  line-height: 1.55;
  color: var(--ink-soft);
}

.kit__tag {
  font-family: var(--ff-mono);
  font-size: 0.54rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--ink-mute);
  white-space: nowrap;
}

/* ---- files ---- */
.kit__files {
  margin: 0;
  padding: 0;
  list-style: none;
  border-top: 1px solid var(--line);
}

.kit__file {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.35rem 1.25rem;
  padding-block: 0.85rem;
  border-bottom: 1px solid var(--line);
}

.kit__file-main {
  display: grid;
  gap: 0.15rem;
  min-width: 0;
}

.kit__file-name {
  font-size: 0.95rem;
  color: var(--ink);
}

.kit__file-meta {
  font-size: 0.85rem;
  line-height: 1.5;
  color: var(--ink-soft);
}

.kit__file-links {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0.4rem 0.9rem;
}

.kit__file-link {
  display: inline-flex;
  align-items: baseline;
  gap: 0.3em;
  padding-bottom: 1px;
  border-bottom: 1px solid var(--line-strong);
  font-family: var(--ff-mono);
  font-size: 0.62rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--c-blue);
  text-decoration: none;
  transition: border-color var(--dur-1) var(--ease), color var(--dur-1) var(--ease);
}

.kit__file-link:hover {
  color: var(--ink);
  border-color: var(--ink);
}

.kit__size {
  color: var(--ink-mute);
  letter-spacing: 0.04em;
}

.kit__note {
  margin: 1rem 0 0;
  max-width: 30rem;
  font-size: 0.82rem;
  line-height: 1.6;
  color: var(--ink-mute);
}

@media (max-width: 860px) {
  .kit {
    grid-template-columns: minmax(0, 1fr);
    gap: 2rem;
  }
}
</style>
