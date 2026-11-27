<script setup lang="ts">
/**
 * The cover is an axis.
 *
 * HumanCOIN and RoboCOIN are the two ends of one measurement: the
 * physiological side of a person acting, and the physical side of real robots.
 * The axis, the two end labels and the paired panels are the whole argument;
 * hovering one end dims the other, the way a comparison should.
 */
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { HERO } from '@/content'
import { useI18n } from '@/composables/useI18n'

const { t } = useI18n()
const side = ref<'human' | 'robot' | null>(null)
const humanVideo = ref<HTMLVideoElement | null>(null)
const robotVideo = ref<HTMLVideoElement | null>(null)
const reducedMotion = ref(false)
let motionQuery: MediaQueryList | undefined

const human = HERO.ends.human
const robot = HERO.ends.robot

function pauseVideos() {
  humanVideo.value?.pause()
  robotVideo.value?.pause()
}

function activate(which: 'human' | 'robot') {
  side.value = which
  if (reducedMotion.value) {
    pauseVideos()
    return
  }
  const current = which === 'human' ? humanVideo.value : robotVideo.value
  const other = which === 'human' ? robotVideo.value : humanVideo.value
  other?.pause()
  if (!current) return
  try {
    current.currentTime = 0
  } catch {}
  void current.play().catch(() => {})
}

function deactivate() {
  side.value = null
  pauseVideos()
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
  <section id="top" class="hero">
    <div class="shell hero__inner">
      <p class="kicker">{{ HERO.kicker }}</p>

      <div class="hero__head">
        <h1 v-reveal class="hero__title">{{ t(HERO.title) }}</h1>
        <p v-reveal="90" class="hero__lede">{{ t(HERO.lede) }}</p>
      </div>

      <div
        v-reveal="160"
        class="compare"
        :class="{ 'is-human': side === 'human', 'is-robot': side === 'robot' }"
        @mouseleave="deactivate"
      >
        <div class="compare__labels">
          <span class="compare__label compare__label--human">{{ t(HERO.axis.left) }}</span>
          <span class="compare__label compare__label--robot">{{ t(HERO.axis.right) }}</span>
        </div>

        <div class="axis">
          <span class="axis__line" aria-hidden="true" />
          <span class="axis__dot axis__dot--human" aria-hidden="true" />
          <span class="axis__dot axis__dot--robot" aria-hidden="true" />
          <span class="axis__label">{{ t(HERO.axis.center) }}</span>
        </div>

        <div class="compare__panels">
          <a
            class="panel panel--human"
            :href="human.href"
            target="_blank"
            rel="noopener noreferrer"
            @mouseenter="activate('human')"
            @mouseleave="deactivate"
            @focus="activate('human')"
            @blur="deactivate"
          >
            <span
              class="panel__media"
              aria-hidden="true"
              :style="{ backgroundImage: `url(${human.media.poster})` }"
            >
              <video
                ref="humanVideo"
                class="panel__video"
                :src="human.media.src"
                :poster="human.media.poster"
                muted
                loop
                playsinline
                preload="none"
                tabindex="-1"
                aria-hidden="true"
              />
              <span class="panel__scrim" />
            </span>

            <span class="panel__content">
              <span class="panel__top">
                <span class="panel__index">{{ human.index }}</span>
                <span class="panel__name">{{ human.name }}</span>
                <span class="panel__stat">{{ human.stat }}</span>
              </span>
              <span class="panel__note">{{ t(human.note) }}</span>
              <span class="panel__link">{{ t(HERO.visit) }} <span aria-hidden="true">↗</span></span>
            </span>

            <span class="panel__play" aria-hidden="true" />
            <span class="panel__hint" aria-hidden="true">{{ t(HERO.hoverHint) }}</span>
            <span class="panel__film" aria-hidden="true">
              <span class="panel__pulse" />{{ t(HERO.filmLabel) }}
            </span>
          </a>

          <a
            class="panel panel--robot"
            :href="robot.href"
            target="_blank"
            rel="noopener noreferrer"
            @mouseenter="activate('robot')"
            @mouseleave="deactivate"
            @focus="activate('robot')"
            @blur="deactivate"
          >
            <span
              class="panel__media"
              aria-hidden="true"
              :style="{ backgroundImage: `url(${robot.media.poster})` }"
            >
              <video
                ref="robotVideo"
                class="panel__video"
                :src="robot.media.src"
                :poster="robot.media.poster"
                muted
                loop
                playsinline
                preload="none"
                tabindex="-1"
                aria-hidden="true"
              />
              <span class="panel__scrim" />
            </span>

            <span class="panel__content">
              <span class="panel__top">
                <span class="panel__index">{{ robot.index }}</span>
                <span class="panel__name">{{ robot.name }}</span>
                <span class="panel__stat">{{ robot.stat }}</span>
              </span>
              <span class="panel__note">{{ t(robot.note) }}</span>
              <span class="panel__link">{{ t(HERO.visit) }} <span aria-hidden="true">↗</span></span>
            </span>

            <span class="panel__play" aria-hidden="true" />
            <span class="panel__hint" aria-hidden="true">{{ t(HERO.hoverHint) }}</span>
            <span class="panel__film" aria-hidden="true">
              <span class="panel__pulse" />{{ t(HERO.filmLabel) }}
            </span>
          </a>
        </div>

        <p class="compare__philosophy">{{ t(HERO.philosophy) }}</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  background: var(--hero-gradient);
  border-bottom: 1px solid var(--line);
}

.hero__inner {
  padding-block: clamp(3rem, 6.5vw, 5rem) clamp(1.5rem, 2.5vw, 2rem);
}

.hero__head {
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
  column-gap: clamp(2rem, 5vw, 4.5rem);
  align-items: end;
  margin-top: 1.4rem;
}

.hero__title {
  max-width: 15ch;
  font-size: clamp(2.5rem, 1.4rem + 3.6vw, 4rem);
  line-height: 1.02;
  text-wrap: balance;
}

.hero__lede {
  max-width: 34rem;
  font-size: clamp(1.02rem, 0.96rem + 0.25vw, 1.12rem);
  line-height: 1.66;
  color: var(--ink-soft);
}

.compare {
  margin-top: clamp(2.1rem, 3.6vw, 2.9rem);
}

.compare__labels {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  font-family: var(--ff-mono);
  font-size: 0.64rem;
  letter-spacing: 0.15em;
  text-transform: uppercase;
}

.compare__label {
  transition: opacity var(--dur-2) var(--ease);
}

.compare__label--human {
  color: var(--c-blue);
}

.compare__label--robot {
  color: var(--c-teal);
}

.axis {
  position: relative;
  height: 1px;
  margin-top: 1rem;
  background: linear-gradient(
    90deg,
    var(--c-blue) 0%,
    var(--axis-line) 22%,
    var(--axis-line) 78%,
    var(--c-teal) 100%
  );
}

.axis__dot {
  position: absolute;
  top: 50%;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  transform: translate(-50%, -50%);
  transition: transform var(--dur-2) var(--ease);
}

.axis__dot--human {
  left: 0;
  background: var(--c-blue);
}

.axis__dot--robot {
  left: 100%;
  background: var(--c-teal);
}

.axis__label {
  position: absolute;
  left: 50%;
  top: 50%;
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0 0.65rem;
  background: var(--paper);
  transform: translate(-50%, -50%);
  font-family: var(--ff-mono);
  font-size: 0.6rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--ink-mute);
  white-space: nowrap;
}

.axis__label::before {
  content: '';
  width: 5px;
  height: 5px;
  border: 1px solid var(--ink);
  background: var(--paper);
  transform: rotate(45deg);
}

.compare__panels {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
}

.panel {
  position: relative;
  display: flex;
  flex-direction: column;
  min-width: 0;
  overflow: hidden;
  padding: 1.5rem 0 1.65rem;
  transition: opacity var(--dur-3) var(--ease);
}

.panel--human {
  padding-right: clamp(1.5rem, 4vw, 3.75rem);
}

.panel--robot {
  padding-left: clamp(1.5rem, 4vw, 3.75rem);
  border-left: 1px solid var(--line);
}

.panel__top {
  display: flex;
  align-items: baseline;
  gap: 0.75rem;
}

.panel__index {
  font-family: var(--ff-mono);
  font-size: 0.55rem;
  letter-spacing: 0.1em;
  color: var(--ink-mute);
}

.panel__name {
  font-family: var(--ff-display);
  font-size: clamp(1.35rem, 1.15rem + 0.9vw, 1.7rem);
  font-weight: 600;
  letter-spacing: -0.04em;
  line-height: 1;
  color: var(--ink);
  transition: color var(--dur-2) var(--ease);
}

.panel__stat {
  margin-left: auto;
  font-size: clamp(1.1rem, 1rem + 0.4vw, 1.32rem);
  font-weight: 500;
  letter-spacing: -0.02em;
  color: var(--ink);
  font-variant-numeric: tabular-nums;
}

.panel__note {
  margin-top: 0.55rem;
  font-size: 0.82rem;
  line-height: 1.55;
  color: var(--ink-soft);
}

.panel__content {
  position: relative;
  z-index: 2;
  display: flex;
  flex: 1;
  flex-direction: column;
}

.panel__link {
  margin-top: auto;
  padding-top: 1.1rem;
  font-family: var(--ff-mono);
  font-size: 0.55rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--ink-mute);
}

.panel__link span {
  display: inline-block;
  transition: transform var(--dur-2) var(--ease);
}

.panel:hover .panel__link span,
.panel:focus-visible .panel__link span {
  transform: translate(2px, -2px);
}

/* The comparison itself: one end comes forward, the other recedes. */
.compare.is-human .panel--robot,
.compare.is-robot .panel--human {
  opacity: 0.35;
}

.compare.is-human .compare__label--robot,
.compare.is-robot .compare__label--human {
  opacity: 0.35;
}

.compare.is-human .axis__dot--human {
  transform: translate(-50%, -50%) scale(1.7);
}

.compare.is-robot .axis__dot--robot {
  transform: translate(-50%, -50%) scale(1.7);
}

.compare__philosophy {
  display: flex;
  align-items: center;
  gap: 0.7rem;
  margin-top: 1.6rem;
  padding-top: 1rem;
  border-top: 1px solid var(--line);
  font-family: var(--ff-mono);
  font-size: 0.64rem;
  letter-spacing: 0.13em;
  text-transform: uppercase;
  color: var(--ink-soft);
}

.compare__philosophy::before {
  content: '';
  width: 18px;
  height: 1px;
  flex: none;
  background: var(--line-strong);
}

/* Hover film: a short muted loop from each project page. */
.panel__media,
.panel__play,
.panel__hint,
.panel__film {
  display: none;
}

@media (min-width: 901px) {
  .panel {
    min-height: clamp(210px, 16vw, 240px);
  }

  .panel__media {
    position: absolute;
    inset: 0;
    z-index: 0;
    display: block;
    overflow: hidden;
    background-position: center;
    background-size: cover;
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.4s var(--ease), clip-path 0.75s var(--ease);
  }

  .panel--human .panel__media {
    clip-path: inset(0 100% 0 0);
  }

  .panel--robot .panel__media {
    clip-path: inset(0 0 0 100%);
  }

  .panel__video {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    filter: saturate(0.55) contrast(0.9) brightness(1.15);
    transform: scale(1.02);
    transition: transform 7s linear;
  }

  .panel__scrim {
    position: absolute;
    inset: 0;
    z-index: 1;
    background:
      linear-gradient(90deg, rgba(250, 252, 254, 0.93) 0%, rgba(250, 252, 254, 0.78) 58%, rgba(250, 252, 254, 0.44) 100%),
      linear-gradient(0deg, rgba(250, 252, 254, 0.58), transparent 62%);
  }

  .panel__play {
    position: absolute;
    top: 56%;
    right: clamp(1.6rem, 4vw, 3rem);
    z-index: 3;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 52px;
    height: 52px;
    border: 1px solid var(--line-strong);
    border-radius: 50%;
    opacity: 0.7;
    pointer-events: none;
    transition: opacity 0.25s var(--ease);
  }

  .panel__play::after {
    content: '';
    width: 0;
    height: 0;
    margin-left: 3px;
    border-top: 6px solid transparent;
    border-bottom: 6px solid transparent;
    border-left: 9px solid var(--ink-soft);
  }

  .panel__hint,
  .panel__film {
    position: absolute;
    right: clamp(1rem, 2vw, 1.4rem);
    bottom: 1.55rem;
    z-index: 3;
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    font-family: var(--ff-mono);
    font-size: 0.5rem;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    pointer-events: none;
    transition: opacity 0.25s var(--ease);
  }

  .panel__hint {
    color: var(--ink-soft);
  }

  .panel__hint::before {
    content: '▷';
    font-size: 0.55rem;
  }

  .panel__film {
    color: var(--ink-soft);
    opacity: 0;
  }

  .panel__pulse {
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background: var(--c-teal);
    animation: film-pulse 1.8s ease-in-out infinite;
  }

  .panel__index,
  .panel__stat,
  .panel__note,
  .panel__link {
    transition: color 0.35s var(--ease);
  }

  .compare.is-human .panel--human .panel__media,
  .compare.is-robot .panel--robot .panel__media {
    opacity: 1;
    clip-path: inset(0);
  }

  .compare.is-human .panel--human .panel__video,
  .compare.is-robot .panel--robot .panel__video {
    transform: scale(1.06);
  }

  .compare.is-human .panel--human .panel__play,
  .compare.is-robot .panel--robot .panel__play,
  .compare.is-human .panel--human .panel__hint,
  .compare.is-robot .panel--robot .panel__hint {
    opacity: 0;
  }

  .compare.is-human .panel--human .panel__film,
  .compare.is-robot .panel--robot .panel__film {
    opacity: 1;
  }

}

@keyframes film-pulse {
  0%,
  100% {
    opacity: 1;
    transform: scale(1);
  }
  50% {
    opacity: 0.35;
    transform: scale(0.78);
  }
}

@media (max-width: 900px) {
  .hero__head {
    grid-template-columns: minmax(0, 1fr);
    row-gap: 1.35rem;
  }

  .hero__title {
    max-width: none;
  }

  .compare__panels {
    grid-template-columns: minmax(0, 1fr);
  }

  .panel--human {
    padding-right: 0;
  }

  .panel--robot {
    padding-left: 0;
    border-left: 0;
    border-top: 1px solid var(--line);
  }
}

@media (max-width: 640px) {
  .hero__title {
    font-size: 2.35rem;
  }

  .panel__top {
    flex-wrap: wrap;
    gap: 0.35rem 0.65rem;
  }

  .panel__stat {
    margin-left: 0;
    width: 100%;
  }

  .compare__labels {
    font-size: 0.56rem;
    letter-spacing: 0.08em;
  }

  .compare__philosophy {
    font-size: 0.56rem;
    letter-spacing: 0.06em;
  }
}

:global(html[lang='zh-CN']) .compare__labels {
  letter-spacing: 0.08em;
}

:global(html[lang='zh-CN']) .compare__philosophy {
  letter-spacing: 0.08em;
}

@media (prefers-reduced-motion: reduce) {
  .panel,
  .axis__dot,
  .panel__name,
  .panel__link span,
  .panel__media,
  .panel__video,
  .panel__play,
  .panel__hint,
  .panel__film {
    transition: none;
  }

  .panel__video {
    transform: none;
  }

  .panel__pulse {
    animation: none;
  }
}
</style>
