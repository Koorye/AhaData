<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { HERO, HIGHLIGHT, HUMAN_COIN, ROBO_COIN } from '@/content'
import { useI18n } from '@/composables/useI18n'
import SectionHead from '@/components/SectionHead.vue'

const { t } = useI18n()
const humanVideo = ref<HTMLVideoElement | null>(null)
const robotVideo = ref<HTMLVideoElement | null>(null)
const reducedMotion = ref(false)
let motionQuery: MediaQueryList | undefined

const human = HERO.ends.human
const robot = HERO.ends.robot
const humanPrimary = HUMAN_COIN.links.find((link) => link.primary) ?? HUMAN_COIN.links[0]
const robotPrimary = ROBO_COIN.links.find((link) => link.primary) ?? ROBO_COIN.links[0]

function pauseVideos() {
  humanVideo.value?.pause()
  robotVideo.value?.pause()
}

function activate(which: 'human' | 'robot') {
  if (reducedMotion.value) return
  const current = which === 'human' ? humanVideo.value : robotVideo.value
  const other = which === 'human' ? robotVideo.value : humanVideo.value
  other?.pause()
  if (!current) return
  try {
    current.currentTime = 0
  } catch {}
  void current.play().catch(() => {})
}

function onMotionChange(event: MediaQueryListEvent) {
  reducedMotion.value = event.matches
  if (event.matches) pauseVideos()
}

onMounted(() => {
  motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
  reducedMotion.value = motionQuery.matches
  motionQuery.addEventListener('change', onMotionChange)
})

onBeforeUnmount(() => {
  motionQuery?.removeEventListener('change', onMotionChange)
  pauseVideos()
})
</script>

<template>
  <section id="highlight" class="section highlight">
    <div class="shell">
      <SectionHead
        :num="HIGHLIGHT.num"
        :kicker="HIGHLIGHT.kicker"
        :title="HIGHLIGHT.title"
        :aside="HIGHLIGHT.aside"
      />

      <article class="highlight-row">
        <div class="highlight-copy">
          <p class="highlight-kicker">{{ t(HUMAN_COIN.kicker) }}</p>
          <h3 class="highlight-name">{{ HUMAN_COIN.name }}</h3>
          <p class="highlight-lede">{{ t(HUMAN_COIN.lede) }}</p>

          <dl class="highlight-stats">
            <div v-for="stat in HUMAN_COIN.stats" :key="stat.value">
              <dt>{{ stat.value }}</dt>
              <dd>{{ t(stat.label) }}</dd>
            </div>
          </dl>

          <a
            class="highlight-link"
            :href="humanPrimary.href"
            target="_blank"
            rel="noopener noreferrer"
          >{{ t(humanPrimary.label) }} <span aria-hidden="true">↗</span></a>
        </div>

        <figure class="highlight-figure">
          <a
            class="highlight-media"
            :href="humanPrimary.href"
            target="_blank"
            rel="noopener noreferrer"
            @mouseenter="activate('human')"
            @mouseleave="pauseVideos"
            @focus="activate('human')"
            @blur="pauseVideos"
          >
            <img :src="human.media.poster" :alt="HUMAN_COIN.name" />
            <video
              ref="humanVideo"
              :src="human.media.src"
              :poster="human.media.poster"
              muted
              loop
              playsinline
              preload="none"
              tabindex="-1"
              aria-hidden="true"
            />
          </a>
          <figcaption>
            <span>{{ t(HUMAN_COIN.figure.caption) }}</span>
            <span>{{ HUMAN_COIN.figure.meta }}</span>
          </figcaption>
        </figure>
      </article>

      <article class="highlight-row highlight-row--reverse">
        <figure class="highlight-figure">
          <a
            class="highlight-media"
            :href="robotPrimary.href"
            target="_blank"
            rel="noopener noreferrer"
            @mouseenter="activate('robot')"
            @mouseleave="pauseVideos"
            @focus="activate('robot')"
            @blur="pauseVideos"
          >
            <img :src="robot.media.poster" :alt="ROBO_COIN.name" />
            <video
              ref="robotVideo"
              :src="robot.media.src"
              :poster="robot.media.poster"
              muted
              loop
              playsinline
              preload="none"
              tabindex="-1"
              aria-hidden="true"
            />
          </a>
          <figcaption>
            <span>{{ t(ROBO_COIN.figure.caption) }}</span>
            <span>{{ ROBO_COIN.figure.meta }}</span>
          </figcaption>
        </figure>

        <div class="highlight-copy">
          <p class="highlight-kicker">{{ t(ROBO_COIN.kicker) }}</p>
          <h3 class="highlight-name">{{ ROBO_COIN.name }}</h3>
          <p class="highlight-lede">{{ t(ROBO_COIN.lede) }}</p>

          <dl class="highlight-stats">
            <div v-for="stat in ROBO_COIN.stats" :key="stat.value">
              <dt>{{ stat.value }}</dt>
              <dd>{{ t(stat.label) }}</dd>
            </div>
          </dl>

          <a
            class="highlight-link"
            :href="robotPrimary.href"
            target="_blank"
            rel="noopener noreferrer"
          >{{ t(robotPrimary.label) }} <span aria-hidden="true">↗</span></a>
        </div>
      </article>

      <div class="highlight__foot">
        <a class="highlight__research" href="research.html">
          {{ t(HIGHLIGHT.research) }} <span aria-hidden="true">↗</span>
        </a>
        <span class="highlight__philosophy">{{ t(HERO.philosophy) }}</span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.highlight-row {
  display: grid;
  grid-template-columns: minmax(0, 0.88fr) minmax(0, 1.12fr);
  gap: clamp(1.75rem, 5vw, 4.25rem);
  align-items: center;
  padding-block: clamp(2.1rem, 4.5vw, 3.25rem);
  border-top: 1px solid var(--line);
}

.highlight-row:first-of-type {
  padding-top: 0;
  border-top: 0;
}

.highlight-row--reverse .highlight-copy {
  order: 2;
}

.highlight-row--reverse .highlight-figure {
  order: 1;
}

.highlight-copy {
  min-width: 0;
}

.highlight-kicker {
  font-family: var(--ff-mono);
  font-size: 0.56rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--ink-mute);
}

.highlight-name {
  margin-top: 0.35rem;
  font-family: var(--ff-display);
  font-size: clamp(2.4rem, 1.7rem + 2.4vw, 3.6rem);
  font-weight: 600;
  letter-spacing: -0.055em;
  line-height: 0.95;
  color: var(--ink);
}

.highlight-lede {
  max-width: 34rem;
  margin-top: 1rem;
  font-size: 0.9rem;
  line-height: 1.65;
  color: var(--ink-soft);
}

.highlight-stats {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem 2.2rem;
  margin: 1.4rem 0 0;
  padding-top: 0.9rem;
  border-top: 1px solid var(--line);
}

.highlight-stats div {
  min-width: 0;
}

.highlight-stats dt {
  font-family: var(--ff-display);
  font-size: clamp(1.3rem, 1rem + 0.8vw, 1.65rem);
  font-weight: 500;
  letter-spacing: -0.04em;
  line-height: 1;
  color: var(--ink);
  font-variant-numeric: tabular-nums;
}

.highlight-stats dd {
  margin: 0.3rem 0 0;
  font-family: var(--ff-mono);
  font-size: 0.48rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--ink-mute);
}

.highlight-link {
  display: inline-block;
  margin-top: 1.15rem;
  padding-bottom: 2px;
  border-bottom: 1px solid var(--line-strong);
  font-family: var(--ff-mono);
  font-size: 0.54rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--ink-soft);
  transition: color var(--dur-1) var(--ease), border-color var(--dur-1) var(--ease);
}

.highlight-link span {
  color: var(--c-blue);
  transition: transform var(--dur-2) var(--ease);
}

.highlight-link:hover {
  color: var(--ink);
  border-color: var(--ink-mute);
}

.highlight-link:hover span {
  transform: translate(2px, -2px);
}

.highlight-figure {
  margin: 0;
  min-width: 0;
}

.highlight-media {
  position: relative;
  display: block;
  aspect-ratio: 2.25 / 1;
  overflow: hidden;
  background: var(--surface);
}

.highlight-media img,
.highlight-media video {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.highlight-media img {
  z-index: 0;
  filter: saturate(0.9) contrast(0.96) brightness(1.05);
  transition: transform var(--dur-4) var(--ease);
}

.highlight-media video {
  z-index: 1;
  opacity: 0;
  filter: saturate(0.95) contrast(0.94) brightness(1.1);
  transition: opacity var(--dur-3) var(--ease);
}

.highlight-media:hover img,
.highlight-media:focus-visible img {
  transform: scale(1.012);
}

.highlight-media:hover video,
.highlight-media:focus-visible video {
  opacity: 1;
}

figcaption {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0.4rem 1rem;
  margin-top: 0.75rem;
  font-family: var(--ff-mono);
  font-size: 0.56rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--ink-mute);
}

.highlight__foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  margin-top: 0.4rem;
  padding-top: 0.8rem;
  border-top: 1px solid var(--line);
  font-family: var(--ff-mono);
  font-size: 0.5rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--ink-mute);
}

.highlight__research {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding-bottom: 3px;
  border-bottom: 1px solid var(--line-strong);
  color: var(--ink-soft);
  transition: color var(--dur-1) var(--ease), border-color var(--dur-1) var(--ease);
}

.highlight__research span {
  color: var(--c-blue);
  transition: transform var(--dur-2) var(--ease);
}

.highlight__research:hover {
  color: var(--ink);
  border-color: var(--ink-mute);
}

.highlight__research:hover span {
  transform: translate(2px, -2px);
}

.highlight__philosophy::before {
  display: inline-block;
  width: 18px;
  height: 1px;
  margin-right: 0.55rem;
  vertical-align: middle;
  background: var(--line-strong);
  content: '';
}

@media (max-width: 900px) {
  .highlight-row {
    grid-template-columns: minmax(0, 1fr);
    gap: 1.5rem;
    padding-block: 2rem;
  }

  .highlight-row--reverse .highlight-copy,
  .highlight-row--reverse .highlight-figure {
    order: 0;
  }

  .highlight-media {
    aspect-ratio: 2 / 1;
  }
}

@media (max-width: 640px) {
  .highlight__foot {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.55rem;
  }

  .highlight-stats {
    gap: 0.9rem 1.5rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .highlight-media img,
  .highlight-media video,
  .highlight-link span,
  .highlight__research span {
    transition: none;
  }
}
</style>
