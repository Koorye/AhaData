<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  DIRECTION_LABEL,
  DIRECTION_ORDER,
  USAGE,
  type UsageDirection,
} from '@/data/usage'
import { useI18n } from '@/composables/useI18n'
import { useTheme } from '@/composables/useTheme'
import type { Bi } from '@/types'
import baaiMark from '@/assets/baai-mark.png'

type Filter = 'all' | UsageDirection

const COPY = {
  kicker: { en: 'ROBOCOIN · USAGE LEDGER', zh: 'ROBOCOIN · 使用清单' } satisfies Bi,
  title: { en: 'Used, not just downloaded.', zh: '不只是被下载。' } satisfies Bi,
  lede: {
    en: 'Every work below uses RoboCOIN in its own way — as training data, a base for rebuilt data, a benchmark, or a fine-tuning set. We keep the records together and let the work speak.',
    zh: '下面每一项都在以自己的方式使用 RoboCOIN：训练数据、二次构建的基础、评测基准，或微调数据。我们不再拆角色，只把记录放在一起。',
  } satisfies Bi,
  back: { en: '← Research', zh: '← 研究' } satisfies Bi,
  all: { en: 'All', zh: '全部' } satisfies Bi,
  count: { en: 'records', zh: '条记录' } satisfies Bi,
  note: {
    en: '82 records as of 27 Nov 2026. Records are not deduplicated: the two RoboHarness entries and the Verdi/VERDI versions are kept as they appear in the source. Institutions are paper affiliations and may be several per work.',
    zh: '截至 2026-11-27 共 82 条记录，未去重：RoboHarness 两个版本、Verdi/VERDI 两个版本按源数据保留。机构为论文署名单位，同一工作可有多家。',
  } satisfies Bi,
  source: {
    en: 'Institution names follow the paper front matter; they are not an endorsement by every listed institution.',
    zh: '机构名取自论文首页，不代表所有列名机构均对工作背书。',
  } satisfies Bi,
  home: { en: 'AhaData Group', zh: 'AhaData Group' } satisfies Bi,
  impact: { en: 'Research', zh: '研究' } satisfies Bi,
} as const

const DIRECTION_ZH: Record<UsageDirection, string> = {
  vla: 'VLA',
  wam: 'WAM',
  wm: '世界模型',
  benchmark: '评测基准',
  other: '其他',
}

const { t, isZh, toggle: toggleLang } = useI18n()
const { resolved, toggle: toggleTheme } = useTheme()

const params = new URLSearchParams(window.location.search)
const requestedDirection = params.get('direction') as UsageDirection | null
const initialFilter: Filter =
  requestedDirection && DIRECTION_ORDER.includes(requestedDirection) ? requestedDirection : 'all'

const active = ref<Filter>(initialFilter)

const counts = computed(() => {
  const result: Record<Filter, number> = { all: USAGE.length, vla: 0, wam: 0, wm: 0, benchmark: 0, other: 0 }
  USAGE.forEach((work) => {
    result[work.direction] += 1
  })
  return result
})

const filtered = computed(() =>
  active.value === 'all' ? USAGE : USAGE.filter((work) => work.direction === active.value),
)

function directionLabel(direction: UsageDirection): string {
  return isZh.value ? DIRECTION_ZH[direction] : DIRECTION_LABEL[direction]
}

function selectFilter(next: Filter) {
  active.value = next
  const url = new URL(window.location.href)
  if (next === 'all') url.searchParams.delete('direction')
  else url.searchParams.set('direction', next)
  window.history.replaceState(null, '', url)
}
</script>

<template>
  <div class="usage-page">
    <header class="usage-nav">
      <a class="usage-brand" href="../">
        <img :src="baaiMark" alt="BAAI" />
        <span class="usage-brand__rule" aria-hidden="true" />
        <span class="usage-brand__name">AhaData</span>
        <span class="usage-brand__group">GROUP</span>
      </a>
      <div class="usage-nav__actions">
        <a class="usage-nav__back" href="../research.html#impact">{{ t(COPY.back) }}</a>
        <button class="usage-icon" type="button" :aria-label="isZh ? 'Switch to English' : '切换到中文'" @click="toggleLang">
          {{ isZh ? 'EN' : '中文' }}
        </button>
        <button
          class="usage-icon usage-icon--theme"
          type="button"
          :aria-label="resolved === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'"
          @click="toggleTheme"
        >
          <svg v-if="resolved === 'dark'" viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.1" aria-hidden="true">
            <circle cx="8" cy="8" r="3.1" />
            <path d="M8 1.4v1.7M8 12.9v1.7M1.4 8h1.7M12.9 8h1.7M3.3 3.3l1.2 1.2M11.5 11.5l1.2 1.2M3.3 12.7l1.2-1.2M11.5 4.5l1.2-1.2" />
          </svg>
          <svg v-else viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.1" aria-hidden="true">
            <path d="M13.2 9.8A5.6 5.6 0 0 1 6.2 2.8a5.6 5.6 0 1 0 7 7z" />
          </svg>
        </button>
      </div>
    </header>

    <main class="usage-main">
      <p class="usage-kicker">{{ t(COPY.kicker) }}</p>
      <h1 class="usage-title">{{ t(COPY.title) }}</h1>
      <p class="usage-lede">{{ t(COPY.lede) }}</p>

      <div class="usage-filters" role="group" aria-label="Filter by direction">
        <button
          type="button"
          :class="{ 'is-active': active === 'all' }"
          :aria-pressed="active === 'all'"
          @click="selectFilter('all')"
        >
          {{ t(COPY.all) }} <span>{{ counts.all }}</span>
        </button>
        <button
          v-for="direction in DIRECTION_ORDER"
          :key="direction"
          type="button"
          :class="{ 'is-active': active === direction }"
          :aria-pressed="active === direction"
          @click="selectFilter(direction)"
        >
          {{ directionLabel(direction) }} <span>{{ counts[direction] }}</span>
        </button>
      </div>

      <p class="usage-count" aria-live="polite">{{ filtered.length }} {{ t(COPY.count) }}</p>

      <ol class="usage-list">
        <li
          v-for="work in filtered"
          :id="work.id"
          :key="work.id"
        >
          <div class="usage-list__main">
            <span class="usage-list__name">{{ work.name }}</span>
            <span class="usage-list__org">{{ work.org }}</span>
          </div>
          <span class="usage-list__type">{{ directionLabel(work.direction) }}</span>
        </li>
      </ol>

      <p class="usage-note">{{ t(COPY.note) }}</p>
      <p class="usage-source">{{ t(COPY.source) }}</p>
    </main>

    <footer class="usage-foot">
      <span>© 2026 {{ t(COPY.home) }} · BAAI</span>
      <span class="usage-foot__links">
        <a href="../research.html#impact">{{ t(COPY.impact) }} ↗</a>
        <a href="https://github.com/FlagOpen/RoboCOIN" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
      </span>
    </footer>
  </div>
</template>

<style scoped>
.usage-page {
  min-height: 100dvh;
  background: var(--paper);
  color: var(--ink-body);
}

.usage-nav {
  position: sticky;
  top: 0;
  z-index: 20;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  max-width: 1080px;
  margin-inline: auto;
  padding: 1.2rem var(--page-gutter);
  border-bottom: 1px solid var(--line);
  background: var(--paper);
}

.usage-brand {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  min-width: 0;
}

.usage-brand img {
  height: 19px;
  width: auto;
  filter: var(--logo-filter);
}

.usage-brand__rule {
  width: 1px;
  height: 17px;
  background: var(--line-strong);
}

.usage-brand__name {
  font-family: var(--ff-display);
  font-size: 1.08rem;
  font-weight: 600;
  letter-spacing: -0.03em;
  color: var(--ink);
}

.usage-brand__group {
  margin-top: 1px;
  font-family: var(--ff-mono);
  font-size: 0.48rem;
  letter-spacing: 0.16em;
  color: var(--ink-mute);
}

.usage-nav__actions {
  display: flex;
  align-items: center;
  gap: 0.9rem;
  flex: none;
}

.usage-nav__back {
  font-family: var(--ff-mono);
  font-size: 0.55rem;
  letter-spacing: 0.02em;
  color: var(--ink-soft);
}

.usage-nav__back:hover {
  color: var(--ink);
}

.usage-icon {
  padding: 0;
  border: 0;
  background: none;
  font-family: var(--ff-mono);
  font-size: 0.55rem;
  letter-spacing: 0.04em;
  color: var(--ink-soft);
  cursor: pointer;
}

.usage-icon:hover {
  color: var(--ink);
}

.usage-icon--theme {
  display: inline-flex;
  align-items: center;
}

.usage-main {
  max-width: 1080px;
  margin-inline: auto;
  padding: clamp(2.5rem, 5vw, 4.5rem) var(--page-gutter) 3.5rem;
}

.usage-kicker {
  font-family: var(--ff-mono);
  font-size: 0.58rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--c-blue);
}

.usage-title {
  max-width: 16em;
  margin-top: 0.8rem;
  font-size: clamp(2.4rem, 4.5vw, 4.2rem);
  letter-spacing: -0.045em;
  line-height: 0.98;
  color: var(--ink);
}

.usage-lede {
  max-width: 40rem;
  margin-top: 1.2rem;
  font-size: 0.98rem;
  line-height: 1.75;
  color: var(--ink-soft);
}

.usage-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
  margin-top: 2rem;
  padding-top: 1rem;
  border-top: 1px solid var(--line-strong);
}

.usage-filters button {
  display: inline-flex;
  align-items: baseline;
  gap: 0.35rem;
  padding: 0.42rem 0.7rem;
  border: 1px solid transparent;
  border-radius: var(--r-pill);
  background: transparent;
  font-family: var(--ff-mono);
  font-size: 0.58rem;
  letter-spacing: 0.04em;
  color: var(--ink-soft);
  cursor: pointer;
  transition: background-color var(--dur-1) var(--ease), color var(--dur-1) var(--ease);
}

.usage-filters button span {
  font-size: 0.48rem;
  color: var(--ink-mute);
}

.usage-filters button:hover {
  background: var(--surface);
  color: var(--ink);
}

.usage-filters button.is-active {
  border-color: var(--line-strong);
  background: var(--t-blue);
  color: var(--ink);
}

.usage-filters button.is-active span {
  color: var(--ink-soft);
}

.usage-count {
  margin-top: 1.1rem;
  font-family: var(--ff-mono);
  font-size: 0.54rem;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--ink-mute);
}

.usage-list {
  margin-top: 0.6rem;
  border-top: 1px solid var(--line-strong);
}

.usage-list li {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 1rem;
  align-items: start;
  padding: 0.85rem 0;
  border-bottom: 1px solid var(--line);
  transition: background-color var(--dur-1) var(--ease);
}

.usage-list__main {
  display: flex;
  flex-direction: column;
  gap: 0.18rem;
  min-width: 0;
}

.usage-list__name {
  font-size: 0.9rem;
  line-height: 1.35;
  letter-spacing: -0.012em;
  color: var(--ink);
}

.usage-list__org {
  font-family: var(--ff-mono);
  font-size: 0.58rem;
  line-height: 1.55;
  letter-spacing: 0.01em;
  color: var(--ink-mute);
}

.usage-list__type {
  padding-top: 0.1rem;
  font-family: var(--ff-mono);
  font-size: 0.5rem;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--c-blue);
  white-space: nowrap;
}

.usage-note,
.usage-source {
  max-width: 48rem;
  margin-top: 2rem;
  font-family: var(--ff-mono);
  font-size: 0.58rem;
  line-height: 1.8;
  color: var(--ink-mute);
}

.usage-source {
  margin-top: 0.8rem;
}

.usage-foot {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0.8rem;
  max-width: 1080px;
  margin-inline: auto;
  padding: 1.2rem var(--page-gutter) 2.2rem;
  border-top: 1px solid var(--line);
  font-family: var(--ff-mono);
  font-size: 0.54rem;
  color: var(--ink-mute);
}

.usage-foot__links {
  display: flex;
  gap: 1.2rem;
}

.usage-foot a:hover {
  color: var(--ink);
}

@media (max-width: 640px) {
  .usage-nav {
    padding-top: 1rem;
    padding-bottom: 1rem;
  }

  .usage-brand__group {
    display: none;
  }

  .usage-nav__back {
    display: none;
  }

  .usage-main {
    padding-top: 2.5rem;
  }

  .usage-title {
    font-size: clamp(2.2rem, 11vw, 3.2rem);
  }

  .usage-list li {
    grid-template-columns: minmax(0, 1fr);
    gap: 0.35rem;
    padding: 0.8rem 0;
  }

  .usage-list__type {
    padding-top: 0;
  }

  .usage-foot {
    flex-direction: column;
  }
}
</style>
