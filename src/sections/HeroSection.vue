<script setup lang="ts">
/**
 * The cover is a diptych.
 *
 * Two stills, one for each corpus. The films are revealed on hover; the
 * typography stays quiet and lets the images carry the contrast.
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
        class="cover"
        :class="{ 'is-human': side === 'human', 'is-robot': side === 'robot' }"
        @mouseleave="deactivate"
      >
        <div class="bridge">
          <span class="bridge__side bridge__side--human">
            <span class="bridge__index">{{ human.index }}</span>
            <span>{{ t(HERO.intent) }}</span>
          </span>
          <span class="bridge__rail" aria-hidden="true" />
          <span class="bridge__core">
            <span class="bridge__diamond" aria-hidden="true" />
            <span>{{ t(HERO.protocol) }}</span>
          </span>
          <span class="bridge__rail" aria-hidden="true" />
          <span class="bridge__side bridge__side--robot">
            <span>{{ t(HERO.action) }}</span>
            <span class="bridge__index">{{ robot.index }}</span>
          </span>
        </div>

        <div class="plates">
          <a
            class="plate plate--human"
            :href="human.href"
            target="_blank"
            rel="noopener noreferrer"
            @mouseenter="activate('human')"
            @focus="activate('human')"
            @blur="deactivate"
          >
            <span class="plate__media">
              <img class="plate__still" :src="human.media.poster" :alt="human.name" />
              <video
                ref="humanVideo"
                class="plate__video"
                :src="human.media.src"
                :poster="human.media.poster"
                muted
                loop
                playsinline
                preload="none"
                tabindex="-1"
                aria-hidden="true"
              />
            </span>

            <span class="plate__body">
              <span class="plate__kind">
                <span>{{ human.index }}</span>
                <span>{{ t(HERO.axis.left) }}</span>
              </span>
              <span class="plate__line">
                <span class="plate__name">{{ human.name }}</span>
                <span class="plate__stat">{{ human.stat }}</span>
              </span>
              <span class="plate__note">{{ t(human.note) }}</span>
              <span class="plate__action">{{ t(HERO.visit) }} <span aria-hidden="true">↗</span></span>
            </span>
          </a>

          <a
            class="plate plate--robot"
            :href="robot.href"
            target="_blank"
            rel="noopener noreferrer"
            @mouseenter="activate('robot')"
            @focus="activate('robot')"
            @blur="deactivate"
          >
            <span class="plate__media">
              <img class="plate__still" :src="robot.media.poster" :alt="robot.name" />
              <video
                ref="robotVideo"
                class="plate__video"
                :src="robot.media.src"
                :poster="robot.media.poster"
                muted
                loop
                playsinline
                preload="none"
                tabindex="-1"
                aria-hidden="true"
              />
            </span>

            <span class="plate__body">
              <span class="plate__kind">
                <span>{{ robot.index }}</span>
                <span>{{ t(HERO.axis.right) }}</span>
              </span>
              <span class="plate__line">
                <span class="plate__name">{{ robot.name }}</span>
                <span class="plate__stat">{{ robot.stat }}</span>
              </span>
              <span class="plate__note">{{ t(robot.note) }}</span>
              <span class="plate__action">{{ t(HERO.visit) }} <span aria-hidden="true">↗</span></span>
            </span>
          </a>
        </div>

        <div class="cover__foot">
          <span class="cover__hint">{{ t(HERO.hoverHint) }}</span>
          <span class="cover__philosophy">{{ t(HERO.philosophy) }}</span>
        </div>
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

.cover {
  margin-top: clamp(2rem, 3.4vw, 2.7rem);
}

.plates {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(1.25rem, 2.6vw, 2.1rem);
}

.plate {
  display: flex;
  flex-direction: column;
  min-width: 0;
  color: var(--ink);
  transition: opacity var(--dur-3) var(--ease);
}

.bridge {
  display: flex;
  align-items: center;
  gap: clamp(0.65rem, 1.5vw, 1.1rem);
  margin-bottom: clamp(0.8rem, 1.4vw, 1.1rem);
}

.bridge__side {
  display: flex;
  flex: none;
  align-items: baseline;
  gap: 0.45rem;
  font-family: var(--ff-mono);
  font-size: 0.58rem;
  letter-spacing: 0.12em;
  line-height: 1.4;
  text-transform: uppercase;
  white-space: nowrap;
}

.bridge__side--human {
  color: var(--c-blue);
}

.bridge__side--robot {
  color: var(--c-teal);
}

.bridge__index {
  font-size: 0.44rem;
  color: var(--ink-mute);
}

.bridge__rail {
  position: relative;
  flex: 1;
  min-width: 10px;
  height: 1px;
  opacity: 0.65;
}

.bridge__side--human + .bridge__rail {
  background: linear-gradient(90deg, var(--c-blue), var(--line));
}

.bridge__core + .bridge__rail {
  background: linear-gradient(90deg, var(--line), var(--c-teal));
}

.bridge__rail::after {
  position: absolute;
  top: -3px;
  right: -1px;
  width: 0;
  height: 0;
  border-top: 3.5px solid transparent;
  border-bottom: 3.5px solid transparent;
  border-left: 5px solid var(--line-strong);
  content: '';
}

.bridge__core {
  display: flex;
  flex: none;
  align-items: center;
  gap: 0.55rem;
  font-family: var(--ff-display);
  font-size: clamp(0.9rem, 0.82rem + 0.3vw, 1.05rem);
  font-weight: 500;
  letter-spacing: -0.02em;
  color: var(--ink);
  white-space: nowrap;
}

.bridge__diamond {
  width: 5px;
  height: 5px;
  border: 1px solid var(--ink-mute);
  transform: rotate(45deg);
}

.plate__media {
  position: relative;
  display: block;
  aspect-ratio: 2 / 1;
  overflow: hidden;
  border: 1px solid var(--line-strong);
  border-radius: var(--r-md);
  background: var(--surface);
  isolation: isolate;
}

.plate__still,
.plate__video {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.plate__still {
  z-index: 0;
  opacity: 0.84;
  filter: saturate(0.88) contrast(0.95) brightness(1.06);
  transition: transform var(--dur-4) var(--ease), opacity var(--dur-3) var(--ease), filter var(--dur-3) var(--ease);
}

.plate__video {
  z-index: 1;
  opacity: 0;
  filter: saturate(0.95) contrast(0.94) brightness(1.14);
  transition: opacity var(--dur-3) var(--ease);
}

.plate:hover .plate__still,
.plate:focus-visible .plate__still {
  opacity: 1;
  transform: scale(1.02);
}

.cover.is-human .plate--human .plate__video,
.cover.is-robot .plate--robot .plate__video {
  opacity: 1;
}

.plate__body {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding-top: 0.9rem;
}

.plate__kind {
  display: flex;
  align-items: baseline;
  gap: 0.4rem;
  margin-bottom: 0.55rem;
  font-family: var(--ff-mono);
  font-size: 0.46rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.plate__kind span:first-child {
  color: var(--ink-mute);
}

.plate--human .plate__kind span:last-child {
  color: var(--c-blue);
}

.plate--robot .plate__kind span:last-child {
  color: var(--c-teal);
}

.plate__line {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 1rem;
  width: 100%;
}

.plate__name {
  font-family: var(--ff-display);
  font-size: clamp(1.2rem, 1rem + 0.55vw, 1.4rem);
  font-weight: 600;
  letter-spacing: -0.04em;
  line-height: 1;
}

.plate__stat {
  font-family: var(--ff-display);
  font-size: clamp(1.35rem, 1.05rem + 0.9vw, 1.7rem);
  font-weight: 500;
  letter-spacing: -0.05em;
  line-height: 1;
  font-variant-numeric: tabular-nums;
  color: var(--ink);
}

.plate__note {
  margin-top: 0.55rem;
  font-family: var(--ff-mono);
  font-size: 0.55rem;
  line-height: 1.55;
  letter-spacing: 0.035em;
  text-transform: uppercase;
  color: var(--ink-mute);
}

.plate__action {
  display: inline-block;
  margin-top: 0.8rem;
  padding-bottom: 2px;
  border-bottom: 1px solid var(--line-strong);
  font-family: var(--ff-mono);
  font-size: 0.52rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--ink-soft);
  transition: border-color var(--dur-1) var(--ease), color var(--dur-1) var(--ease);
}

.plate__action span {
  display: inline-block;
  color: var(--ink-mute);
  transition: transform var(--dur-2) var(--ease);
}

.plate:hover .plate__action,
.plate:focus-visible .plate__action {
  color: var(--ink);
  border-color: var(--ink-mute);
}

.plate:hover .plate__action span,
.plate:focus-visible .plate__action span {
  transform: translate(2px, -2px);
}

.cover.is-human .plate--robot,
.cover.is-robot .plate--human {
  opacity: 0.56;
}

.cover.is-human .bridge__side--robot,
.cover.is-robot .bridge__side--human {
  opacity: 0.35;
}

.bridge__side {
  transition: opacity var(--dur-2) var(--ease);
}

.cover__foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  margin-top: 1.15rem;
  padding-top: 0.7rem;
  border-top: 1px solid var(--line);
  font-family: var(--ff-mono);
  font-size: 0.5rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--ink-mute);
}

.cover__philosophy::before {
  display: inline-block;
  width: 18px;
  height: 1px;
  margin-right: 0.55rem;
  vertical-align: middle;
  background: var(--line-strong);
  content: '';
}

@media (max-width: 900px) {
  .hero__head {
    grid-template-columns: minmax(0, 1fr);
    row-gap: 1.35rem;
  }

  .hero__title {
    max-width: none;
  }
}

@media (max-width: 760px) {
  .plates {
    grid-template-columns: minmax(0, 1fr);
    gap: 1.6rem;
  }

  .bridge {
    gap: 0.5rem;
  }

  .bridge__side {
    gap: 0.3rem;
    font-size: 0.46rem;
    letter-spacing: 0.06em;
  }

  .bridge__index {
    font-size: 0.4rem;
  }

  .bridge__core {
    gap: 0.35rem;
    font-size: 0.68rem;
    letter-spacing: -0.01em;
  }

  .bridge__diamond {
    width: 4px;
    height: 4px;
  }

  .bridge__rail {
    min-width: 5px;
  }

  .cover__foot {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.45rem;
  }

  .cover__hint {
    display: none;
  }
}

@media (max-width: 370px) {
  .bridge__rail {
    display: none;
  }

  .bridge {
    justify-content: space-between;
  }
}

@media (prefers-reduced-motion: reduce) {
  .plate__still,
  .plate__video,
  .plate__action,
  .plate__action span {
    transition: none;
  }
}
</style>
