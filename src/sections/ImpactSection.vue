<script setup lang="ts">
import usageMap from '@/assets/usage-map.svg?raw'
import { computed, ref } from 'vue'
import SectionHead from '@/components/SectionHead.vue'
import TrendLine from '@/components/TrendLine.vue'
import { IMPACT } from '@/content'
import { useI18n } from '@/composables/useI18n'
import { DOWNLOAD_TRENDS, IMPACT_BRANCHES, MAP_TOP } from '@/data/impact'

const { t } = useI18n()

const branchColumns = computed(() => [
  [IMPACT_BRANCHES[0]],
  [IMPACT_BRANCHES[1]],
  IMPACT_BRANCHES.slice(2),
])

interface MapTip {
  code: string
  count: number
  x: number
  y: number
}

const mapTip = ref<MapTip | null>(null)

function onMapMove(event: MouseEvent) {
  const target = event.target as Element | null
  const group = target?.closest?.('.map-point-group') as HTMLElement | null
  if (!group) {
    mapTip.value = null
    return
  }

  const code = group.dataset.code
  const count = Number(group.dataset.count)
  if (!code || !Number.isFinite(count)) {
    mapTip.value = null
    return
  }

  const rect = (event.currentTarget as HTMLElement).getBoundingClientRect()
  mapTip.value = {
    code,
    count,
    x: Math.min(Math.max(event.clientX - rect.left, 38), rect.width - 38),
    y: event.clientY - rect.top,
  }
}
</script>

<template>
  <section id="impact" class="section">
    <div class="shell">
      <SectionHead
        :num="IMPACT.num"
        :kicker="IMPACT.kicker"
        :title="IMPACT.title"
        :aside="IMPACT.aside"
      />

      <div class="impact-board">
        <section class="band band--top">
          <div class="downloads">
            <header class="band__head">
              <p class="band__label">{{ t(IMPACT.cards.downloads.label) }}</p>
              <p class="band__note">{{ t(IMPACT.cards.downloads.note) }}</p>
            </header>

            <div class="trends">
              <article
                v-for="trend in DOWNLOAD_TRENDS"
                :key="trend.name"
                class="trend"
              >
                <div class="trend__top">
                  <p class="trend__name">{{ trend.name }}</p>
                  <span class="trend__tag">{{ trend.tag }}</span>
                </div>
                <p class="trend__value">{{ trend.value }}</p>
                <TrendLine
                  :points="trend.points"
                  :labels="trend.labels"
                  :color="trend.color"
                  :title="trend.name"
                />
                <p class="trend__note">{{ trend.note }}</p>
              </article>
            </div>
          </div>

          <div class="usage">
            <header class="band__head">
              <p class="band__label">{{ t(IMPACT.cards.map.label) }}</p>
              <p class="band__note">{{ t(IMPACT.cards.map.note) }}</p>
            </header>
            <div
              class="map-frame"
              @mouseover="onMapMove"
              @mousemove="onMapMove"
              @mouseleave="mapTip = null"
            >
              <div class="usage-map" v-html="usageMap" />
              <div
                v-if="mapTip"
                class="map-tip"
                :style="{ left: `${mapTip.x}px`, top: `${mapTip.y}px` }"
              >
                <span class="map-tip__code">{{ mapTip.code }}</span>
                <span class="map-tip__count">{{ mapTip.count }}</span>
              </div>
            </div>
            <p class="map-hint">{{ t(IMPACT.cards.map.hint!) }}</p>
            <ul class="map-legend">
              <li v-for="country in MAP_TOP" :key="country.code">
                <span class="map-legend__dot" :class="{ 'is-primary': country.primary }" />
                <span>{{ country.code }}</span>
                <span class="map-legend__count">{{ country.count }}</span>
              </li>
            </ul>
          </div>
        </section>

        <section class="band band--branches">
          <header class="band__head">
            <p class="band__label">{{ t(IMPACT.cards.branches.label) }}</p>
            <p class="band__note">{{ t(IMPACT.cards.branches.note) }}</p>
          </header>

          <div class="branches">
            <div
              v-for="(column, columnIndex) in branchColumns"
              :key="columnIndex"
              class="branch-column"
              :class="{ 'branch-column--stacked': column.length > 1 }"
            >
              <section
                v-for="branch in column"
                :key="branch.key"
                class="branch"
              >
                <header class="branch__head">
                  <h3 class="branch__title">{{ t(branch.label) }}</h3>
                  <a class="branch__all" :href="branch.allHref">
                    {{ t(IMPACT.branchLink) }} <span aria-hidden="true">↗</span>
                  </a>
                </header>

                <ul class="branch__list">
                  <li v-for="item in branch.items" :key="item.work">
                    <a class="branch__item" :href="item.href ?? branch.allHref" :target="item.href ? '_blank' : undefined" :rel="item.href ? 'noopener noreferrer' : undefined">
                      <span class="branch__logo" aria-hidden="true">
                        <img v-if="item.logo" :src="item.logo" alt="" />
                        <span v-else class="branch__monogram">{{ item.mark }}</span>
                      </span>
                      <span class="branch__copy">
                        <span class="branch__work">{{ item.work }}</span>
                        <span class="branch__org">{{ item.org }}</span>
                      </span>
                      <span class="branch__arrow" aria-hidden="true">↗</span>
                    </a>
                  </li>
                </ul>
              </section>
            </div>
          </div>
        </section>

      </div>

      <div class="impact__all">
        <a class="impact__all-link" href="usage/">
          {{ t(IMPACT.allLink) }}
          <span aria-hidden="true">↗</span>
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.impact-board {
  border-top: 1px solid var(--line-strong);
}

.band {
  padding: 1.15rem 0 1.25rem;
}

.band + .band {
  border-top: 1px solid var(--line);
}

.band__head {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.3rem 1rem;
  margin-bottom: 0.8rem;
}

.band__label {
  font-family: var(--ff-mono);
  font-size: 0.56rem;
  letter-spacing: 0.13em;
  text-transform: uppercase;
  color: var(--c-blue);
}

.band__note {
  max-width: 74%;
  font-family: var(--ff-mono);
  font-size: 0.52rem;
  line-height: 1.5;
  letter-spacing: 0.01em;
  color: var(--ink-mute);
  text-align: right;
}

/* Top: two download trends at left, map at right */
.band--top {
  display: grid;
  grid-template-columns: 7fr 5fr;
}

.downloads {
  min-width: 0;
  padding-right: 2rem;
}

.trends {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.6rem;
}

.trend {
  min-width: 0;
}

.trend + .trend {
  padding-left: 1.6rem;
  border-left: 1px solid var(--line);
}

.trend__top {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.5rem;
}

.trend__name {
  font-family: var(--ff-mono);
  font-size: 0.58rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--c-blue);
}

.trend__tag {
  font-family: var(--ff-mono);
  font-size: 0.46rem;
  letter-spacing: 0.08em;
  color: var(--ink-mute);
}

.trend__value {
  margin: 0.25rem 0 0;
  font-family: var(--ff-display);
  font-size: clamp(2.15rem, 3.3vw, 2.8rem);
  font-weight: 600;
  letter-spacing: -0.06em;
  line-height: 0.95;
  color: var(--ink);
}

.trend__note {
  margin-top: 0.4rem;
  font-family: var(--ff-mono);
  font-size: 0.5rem;
  line-height: 1.55;
  letter-spacing: 0.01em;
  color: var(--ink-mute);
}

/* Registered-use map */
.usage {
  display: flex;
  flex-direction: column;
  min-width: 0;
  padding-left: 2rem;
  border-left: 1px solid var(--line);
}

.usage-map {
  position: relative;
  margin: 0 -0.25rem;
}

.usage-map::before {
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at 78% 34%, rgba(106, 159, 151, 0.08), transparent 36%);
  content: '';
  pointer-events: none;
}

.usage-map :deep(svg) {
  position: relative;
  display: block;
  width: 100%;
  height: auto;
}

.usage-map :deep(.map-grid line) {
  stroke: var(--line-strong);
  stroke-width: 0.5;
  opacity: 0.12;
}

.usage-map :deep(.map-land circle) {
  fill: var(--ink-mute);
  opacity: 0.18;
}

.map-frame {
  position: relative;
}

.usage-map :deep(.map-point-group) {
  cursor: pointer;
}

.usage-map :deep(.map-point-hit) {
  fill: transparent;
  pointer-events: all;
}

.usage-map :deep(.map-point) {
  fill: var(--c-blue);
  stroke: var(--paper);
  stroke-width: 1;
  pointer-events: none;
  transition: fill var(--dur-1) var(--ease), stroke-width var(--dur-1) var(--ease);
}

.usage-map :deep(.map-point--primary) {
  fill: var(--c-teal);
}

.usage-map :deep(.map-point-group:hover .map-point) {
  fill: var(--c-teal);
  stroke-width: 1.8;
}

.map-tip {
  position: absolute;
  z-index: 5;
  display: inline-flex;
  align-items: baseline;
  gap: 0.45rem;
  padding: 0.3rem 0.45rem;
  border: 1px solid var(--line-strong);
  background: var(--paper);
  box-shadow: 0 2px 8px rgba(10, 20, 30, 0.08);
  font-family: var(--ff-mono);
  font-size: 0.55rem;
  line-height: 1;
  white-space: nowrap;
  pointer-events: none;
  transform: translate(-50%, calc(-100% - 8px));
}

.map-tip__code {
  color: var(--ink);
  letter-spacing: 0.04em;
}

.map-tip__count {
  color: var(--ink-soft);
}

.map-hint {
  margin-top: 0.45rem;
  font-family: var(--ff-mono);
  font-size: 0.46rem;
  line-height: 1.4;
  color: var(--ink-mute);
}

.usage-map :deep(.map-labels text) {
  pointer-events: none;
  fill: var(--ink-soft);
  font-family: var(--ff-mono);
  font-size: 11px;
  letter-spacing: 0.04em;
}

.map-legend {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem 0.9rem;
  margin-top: auto;
  padding-top: 0.75rem;
  border-top: 1px solid var(--line);
}

.map-legend li {
  display: flex;
  gap: 0.35rem;
  align-items: center;
  font-family: var(--ff-mono);
  font-size: 0.6rem;
  letter-spacing: 0.04em;
  color: var(--ink-mute);
}

.map-legend__dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--c-blue);
}

.map-legend__dot.is-primary {
  background: var(--c-teal);
}

.map-legend__count {
  color: var(--ink);
}

/* The selected-work columns */
.branches {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
}

.branch-column {
  min-width: 0;
  padding: 1rem 1.4rem 1.2rem 0;
}

.branch-column:nth-child(n + 2) {
  padding-left: 1.4rem;
  border-left: 1px solid var(--line);
}

.branch-column:nth-child(3) {
  padding-right: 0;
}

.branch-column--stacked .branch + .branch {
  margin-top: calc(1.5rem + 1px);
  padding-top: 0;
  border-top: 0;
}

.branch__head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.6rem;
  padding-bottom: 0.5rem;
  border-bottom: 1px solid var(--line);
}

.branch__title {
  margin: 0;
  font-family: var(--ff-mono);
  font-size: 0.58rem;
  font-weight: 400;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--ink);
}

.branch__all {
  flex: none;
  font-family: var(--ff-mono);
  font-size: 0.48rem;
  letter-spacing: 0.02em;
  color: var(--ink-mute);
  transition: color var(--dur-1) var(--ease);
}

.branch__all:hover {
  color: var(--ink);
}

.branch__list {
  margin-top: 0.2rem;
}

.branch__item {
  display: grid;
  grid-template-columns: 72px minmax(0, 1fr) 10px;
  gap: 0.55rem;
  align-items: center;
  min-height: 3.1rem;
  padding: 0.5rem 0;
  border-bottom: 1px solid var(--line);
}

.branch__logo {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 72px;
  height: 30px;
  border-radius: 3px;
}

.branch__logo img {
  max-width: 72px;
  width: auto;
  height: 24px;
  object-fit: contain;
  opacity: 0.62;
  transition: opacity var(--dur-2) var(--ease);
}

.branch__logo img[src*='sensetime.png'] {
  width: 24px;
  height: auto;
}

.branch__monogram {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  border: 1px solid var(--line-strong);
  border-radius: 50%;
  font-family: var(--ff-mono);
  font-size: 0.46rem;
  letter-spacing: 0.02em;
  color: var(--ink-mute);
}

.branch__copy {
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  min-width: 0;
}

.branch__work {
  overflow: hidden;
  font-size: 0.74rem;
  line-height: 1.3;
  letter-spacing: -0.01em;
  color: var(--ink);
  text-overflow: ellipsis;
  white-space: normal;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
}

.branch__org {
  overflow: hidden;
  font-family: var(--ff-mono);
  font-size: 0.46rem;
  line-height: 1.45;
  color: var(--ink-mute);
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}

.branch__arrow {
  font-family: var(--ff-mono);
  font-size: 0.55rem;
  color: var(--ink-mute);
  opacity: 0;
  transition: opacity var(--dur-1) var(--ease), transform var(--dur-1) var(--ease);
}

.branch__item:hover .branch__work {
  text-decoration: underline;
  text-underline-offset: 0.17em;
  text-decoration-thickness: 1px;
}

:global(html[data-theme='dark'] .branch__logo) {
  background: var(--logo-plate);
}

.branch__item:hover .branch__logo img {
  opacity: 1;
}

.branch__item:hover .branch__arrow {
  opacity: 1;
  transform: translate(1px, -1px);
}


/* Bottom CTA */
.impact__all {
  display: flex;
  justify-content: flex-start;
  margin-top: 1.15rem;
}

.impact__all-link {
  display: inline-flex;
  align-items: baseline;
  gap: 0.45rem;
  font-family: var(--ff-mono);
  font-size: 0.6rem;
  letter-spacing: 0.04em;
  color: var(--ink-soft);
}

.impact__all-link span {
  font-size: 0.72rem;
  transition: transform var(--dur-1) var(--ease);
}

.impact__all-link:hover {
  color: var(--ink);
}

.impact__all-link:hover span {
  transform: translate(2px, -2px);
}



@media (max-width: 1060px) {
  .trends {
    gap: 1.1rem;
  }

  .trend + .trend {
    padding-left: 1.1rem;
  }

}

@media (max-width: 940px) {
  .band--top {
    grid-template-columns: 1fr;
  }

  .downloads {
    padding-right: 0;
  }

  .usage {
    margin-top: 1.3rem;
    padding-top: 1.3rem;
    padding-left: 0;
    border-top: 1px solid var(--line);
    border-left: 0;
  }

  .usage-map {
    max-width: 34rem;
  }

}

@media (max-width: 1000px) {
  .branches {
    grid-template-columns: 1fr;
  }

  .branch-column,
  .branch-column:nth-child(2),
  .branch-column:nth-child(3) {
    padding: 1.1rem 0;
    border-left: 0;
  }

  .branch-column:nth-child(n + 2) {
    border-top: 1px solid var(--line);
  }
}

@media (max-width: 640px) {
  .band {
    padding: 1rem 0 1.1rem;
  }


  .band__note {
    max-width: none;
    text-align: left;
  }

  .trends {
    grid-template-columns: 1fr;
    gap: 1rem;
  }

  .trend + .trend {
    padding-top: 1rem;
    padding-left: 0;
    border-top: 1px solid var(--line);
    border-left: 0;
  }

  .trend__value {
    font-size: 2.4rem;
  }

  .band__head {
    margin-bottom: 0.7rem;
  }

  .impact__all {
    justify-content: flex-start;
  }
}
</style>
