<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { BELIEF, HUMAN_COIN, ROBO_COIN, SLOGAN } from '@/content'
import { useI18n } from '@/composables/useI18n'

const props = defineProps<{ ready: boolean }>()
const emit = defineEmits<{ ready: [] }>()
const { t } = useI18n()

const humanIndex = computed(() =>
  HUMAN_COIN.stats
    .slice(1)
    .map((stat) => `${stat.value} ${t(stat.label)}`)
    .join(' · '),
)
const robotIndex = computed(() =>
  ROBO_COIN.stats
    .slice(1)
    .map((stat) => `${stat.value} ${t(stat.label)}`)
    .join(' · '),
)

const humanImage = ref<HTMLImageElement | null>(null)
const robotImage = ref<HTMLImageElement | null>(null)

function wait(ms: number) {
  return new Promise((resolve) => window.setTimeout(resolve, ms))
}

onMounted(async () => {
  const start = performance.now()
  const images = [humanImage.value, robotImage.value]
    .filter((image): image is HTMLImageElement => Boolean(image))
    .map((image) => image.decode().catch(() => undefined))

  await Promise.race([
    Promise.all([...images, document.fonts.ready]),
    wait(3000),
  ])

  const minimum = 1600
  const elapsed = performance.now() - start
  if (elapsed < minimum) await wait(minimum - elapsed)
  emit('ready')
})
</script>

<template>
  <section id="top" class="cover" :class="{ 'is-ready': props.ready }">
    <div class="shell cover__head">
      <p class="kicker">{{ SLOGAN.kicker }}</p>

      <h1 class="cover__title">{{ t(SLOGAN.title) }}</h1>

      <div class="cover__subhead">
        <p class="cover__belief">{{ t(BELIEF.kicker) }}</p>
        <p class="cover__statement">{{ t(BELIEF.statement) }}</p>
      </div>
    </div>

    <div class="shell cover__stage">
      <figure class="cover__portrait cover__portrait--human">
        <span class="cover__frame">
          <img
            ref="humanImage"
            fetchpriority="high"
            :src="'img/cover-mannequin.jpg'"
            alt="Featureless mannequin wearing an EEG headband and a sensor glove"
          />
        </span>
        <figcaption class="cover__portrait-caption">
          <span>{{ t(BELIEF.observe) }}</span>
          <em>{{ BELIEF.signals }}</em>
        </figcaption>
      </figure>

      <div class="cover__rail">
        <span class="cover__line" aria-hidden="true" />

        <span class="cover__label cover__label--observe">
          <b>{{ t(BELIEF.observe) }}</b>
          <em>{{ BELIEF.signals }}</em>
        </span>
        <span class="cover__label cover__label--act">
          <b>{{ t(BELIEF.act) }}</b>
          <em>{{ t(BELIEF.embodiments) }}</em>
        </span>

        <span class="cover__rings" aria-hidden="true">
          <span class="cover__ring cover__ring--1">
            <span class="cover__orbit"><i class="cover__orbit-dot" /></span>
          </span>
          <span class="cover__ring cover__ring--2">
            <span class="cover__orbit"><i class="cover__orbit-dot cover__orbit-dot--teal" /></span>
          </span>
          <span class="cover__ring cover__ring--3">
            <span class="cover__orbit"><i class="cover__orbit-dot cover__orbit-dot--soft" /></span>
          </span>
        </span>

        <span class="cover__node">
          <b>z</b>
          <em>{{ t(BELIEF.intent) }}</em>
        </span>
        <span class="cover__clock-label">{{ t(BELIEF.clock) }}</span>
      </div>

      <figure class="cover__portrait cover__portrait--robot">
        <span class="cover__frame">
          <img
            ref="robotImage"
            fetchpriority="high"
            :src="'img/cover-robot-ai.jpg'"
            alt="White bimanual humanoid robot on a coral background"
          />
        </span>
        <figcaption class="cover__portrait-caption">
          <span>{{ t(BELIEF.act) }}</span>
          <em>{{ t(BELIEF.embodiments) }}</em>
        </figcaption>
      </figure>
    </div>

    <div class="shell cover__bottom">
      <div class="cover__stat cover__stat--human">
        <b>{{ HUMAN_COIN.name }}</b>
        <em>{{ HUMAN_COIN.stats[0].value }}</em>
        <i>{{ humanIndex }}</i>
      </div>

      <div class="cover__center">
        <p class="cover__caption">{{ t(BELIEF.caption) }}</p>
        <a class="cover__next" href="#highlight">
          {{ t(SLOGAN.next) }} <span aria-hidden="true">↓</span>
        </a>
      </div>

      <div class="cover__stat cover__stat--robot">
        <b>{{ ROBO_COIN.name }}</b>
        <em>{{ ROBO_COIN.stats[0].value }}</em>
        <i>{{ robotIndex }}</i>
      </div>
    </div>
  </section>
</template>

<style scoped>
.cover {
  display: flex;
  flex-direction: column;
  min-height: 0;
  padding-block: clamp(2rem, 4.5vh, 3.5rem) clamp(1.4rem, 3vh, 2rem);
  background: var(--hero-gradient);
  border-bottom: 1px solid var(--line);
}

.cover__head {
  flex: none;
}

.cover__title {
  max-width: none;
  font-size: clamp(1.35rem, 5.6vw, 4.6rem);
  font-weight: 400;
  letter-spacing: -0.055em;
  line-height: 1;
  white-space: nowrap;
  color: var(--ink);
}

.cover__subhead {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 34rem);
  gap: 2rem;
  align-items: baseline;
  margin-top: 1.1rem;
  padding-top: 0.7rem;
  border-top: 1px solid var(--line);
}

.cover__belief {
  font-family: var(--ff-mono);
  font-size: 0.5rem;
  letter-spacing: 0.13em;
  text-transform: uppercase;
  color: var(--ink-mute);
}

.cover__statement {
  justify-self: end;
  max-width: 32rem;
  font-size: 0.88rem;
  line-height: 1.55;
  text-align: right;
  color: var(--ink-soft);
}

.cover__stage {
  --stage-gap: clamp(1.5rem, 4vw, 4rem);

  display: grid;
  flex: 1;
  grid-template-columns: minmax(0, 260px) minmax(320px, 1fr) minmax(0, 260px);
  align-items: center;
  gap: var(--stage-gap);
  padding-block: clamp(1.5rem, 3vh, 2.5rem);
}

.cover__portrait {
  position: relative;
  margin: 0;
  min-width: 0;
}

.cover__portrait::after {
  position: absolute;
  top: 50%;
  width: var(--stage-gap);
  height: 1px;
  background: var(--line-strong);
  content: '';
  opacity: 0.85;
}

.cover__portrait--human::after {
  left: 100%;
}

.cover__portrait--robot::after {
  right: 100%;
}

.cover__frame {
  display: block;
  width: 100%;
  aspect-ratio: 1;
  overflow: hidden;
  border-radius: 50%;
  background: var(--surface);
}

.cover__frame img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.cover__portrait-caption {
  display: none;
}

.cover__rail {
  position: relative;
  align-self: center;
  min-width: 0;
  height: clamp(180px, 25vh, 250px);
}

.cover__line {
  position: absolute;
  top: 50%;
  right: 0;
  left: 0;
  height: 1px;
  background: var(--line-strong);
  opacity: 0.85;
}

.cover__label {
  position: absolute;
  z-index: 2;
  top: calc(50% - 82px);
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  font-family: var(--ff-mono);
  text-transform: uppercase;
}

.cover__label b {
  font-size: 0.58rem;
  font-weight: 400;
  letter-spacing: 0.14em;
}

.cover__label em {
  font-size: 0.45rem;
  font-style: normal;
  letter-spacing: 0.06em;
  line-height: 1.4;
  color: var(--ink-mute);
}

.cover__label--observe {
  left: 0;
  color: var(--c-blue);
}

.cover__label--act {
  right: 0;
  align-items: flex-end;
  text-align: right;
  color: var(--c-teal);
}

.cover__rings {
  position: absolute;
  z-index: 3;
  inset: 0;
  pointer-events: none;
}

.cover__ring {
  position: absolute;
  top: 50%;
  left: 50%;
  border: 1px solid var(--line-strong);
  border-radius: 50%;
  opacity: 0;
  transform: translate(-50%, -50%) scale(0.72);
  animation: ring-in 0.7s var(--ease) forwards;
}

.cover__ring--1 {
  width: clamp(80px, 7vw, 108px);
  height: clamp(80px, 7vw, 108px);
  animation-delay: 0.12s;
}

.cover__ring--2 {
  width: clamp(136px, 12vw, 184px);
  height: clamp(136px, 12vw, 184px);
  border-color: color-mix(in srgb, var(--c-blue) 28%, var(--line-strong));
  animation-delay: 0.42s;
}

.cover__ring--3 {
  width: clamp(210px, 20vw, 310px);
  height: clamp(210px, 20vw, 310px);
  border-style: dashed;
  border-color: var(--line);
  animation-delay: 0.72s;
}

.cover__orbit {
  position: absolute;
  inset: 0;
  animation: cover-orbit 2.2s linear infinite;
}

.cover__ring--2 .cover__orbit {
  animation-duration: 3.1s;
  animation-direction: reverse;
}

.cover__ring--3 .cover__orbit {
  animation-duration: 4.2s;
}

.cover.is-ready .cover__ring--1 .cover__orbit {
  animation-duration: 7s;
}

.cover.is-ready .cover__ring--2 .cover__orbit {
  animation-duration: 9s;
}

.cover.is-ready .cover__ring--3 .cover__orbit {
  animation-duration: 11s;
}

.cover__orbit-dot {
  position: absolute;
  top: -3px;
  left: 50%;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--c-blue);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--c-blue) 18%, transparent), 0 0 14px 4px color-mix(in srgb, var(--c-blue) 52%, transparent);
  transform: translateX(-50%);
  animation: cover-pulse 1.8s ease-in-out infinite;
}

.cover__orbit-dot--teal {
  width: 5px;
  height: 5px;
  background: var(--c-teal);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--c-teal) 18%, transparent), 0 0 12px 3px color-mix(in srgb, var(--c-teal) 48%, transparent);
}

.cover__orbit-dot--soft {
  width: 4px;
  height: 4px;
  background: var(--ink-mute);
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--ink-mute) 14%, transparent), 0 0 10px 2px color-mix(in srgb, var(--ink-mute) 35%, transparent);
}

.cover__node {
  position: absolute;
  z-index: 5;
  top: 50%;
  left: 50%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: var(--paper);
  transform: translate(-50%, -50%);
  text-align: center;
}

.cover__node b {
  font-family: var(--ff-display);
  font-size: 1.2rem;
  font-style: italic;
  font-weight: 400;
  line-height: 1;
}

.cover__node em {
  margin-top: 0.15rem;
  font-family: var(--ff-mono);
  font-size: 0.35rem;
  font-style: normal;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--ink-mute);
}

.cover__clock-label {
  position: absolute;
  z-index: 2;
  bottom: calc(50% - 94px);
  left: 50%;
  padding: 0 0.35rem;
  background: var(--paper);
  transform: translateX(-50%);
  font-family: var(--ff-mono);
  font-size: 0.44rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--ink-mute);
  white-space: nowrap;
}

.cover__bottom {
  display: grid;
  flex: none;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.3fr) minmax(0, 1fr);
  gap: clamp(1.5rem, 4vw, 4rem);
  align-items: end;
  padding-top: 0.9rem;
  border-top: 1px solid var(--line);
}

.cover__stat {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  font-family: var(--ff-mono);
  text-transform: uppercase;
}

.cover__stat--human {
  justify-self: start;
  align-items: flex-start;
}

.cover__stat--robot {
  justify-self: end;
  align-items: flex-end;
  text-align: right;
}

.cover__stat b {
  font-size: 0.48rem;
  font-weight: 400;
  letter-spacing: 0.12em;
  color: var(--ink-mute);
}

.cover__stat em {
  font-family: var(--ff-display);
  font-size: clamp(1.2rem, 1rem + 0.45vw, 1.45rem);
  font-style: normal;
  font-weight: 400;
  letter-spacing: -0.04em;
  line-height: 1;
  text-transform: none;
  color: var(--ink);
  font-variant-numeric: tabular-nums;
}

.cover__stat i {
  font-size: 0.4rem;
  font-style: normal;
  letter-spacing: 0.06em;
  color: var(--ink-mute);
}

.cover__center {
  justify-self: center;
  max-width: 30rem;
  text-align: center;
}

.cover__caption {
  font-size: 0.86rem;
  line-height: 1.55;
  color: var(--ink-soft);
}

.cover__next {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  margin-top: 0.55rem;
  padding-bottom: 3px;
  border-bottom: 1px solid var(--line-strong);
  font-family: var(--ff-mono);
  font-size: 0.5rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--ink-soft);
  white-space: nowrap;
}

.cover__next span {
  color: var(--c-blue);
}

.cover__head,
.cover__bottom,
.cover__label,
.cover__portrait-caption,
.cover__node em,
.cover__clock-label {
  transition: opacity 0.7s var(--ease), transform 0.7s var(--ease);
}

.cover:not(.is-ready) .cover__head,
.cover:not(.is-ready) .cover__bottom,
.cover:not(.is-ready) .cover__label,
.cover:not(.is-ready) .cover__portrait-caption,
.cover:not(.is-ready) .cover__node em,
.cover:not(.is-ready) .cover__clock-label {
  opacity: 0;
  transform: translateY(8px);
  pointer-events: none;
}

.cover__stage {
  view-transition-name: cover-stage;
}

.cover:not(.is-ready) .cover__stage {
  position: fixed;
  inset: 0;
  z-index: 90;
  width: 100vw;
  max-width: none;
  height: 100svh;
  margin: 0;
  padding: clamp(1.5rem, 4vw, 4rem);
  grid-template-columns: minmax(0, 32vw) minmax(0, 1fr) minmax(0, 32vw);
  gap: 0;
  background: var(--paper);
}

.cover:not(.is-ready) .cover__portrait {
  width: 100%;
}

.cover:not(.is-ready) .cover__rail {
  height: 58vh;
}

.cover:not(.is-ready) .cover__ring--1 {
  width: clamp(100px, 10vw, 140px);
  height: clamp(100px, 10vw, 140px);
}

.cover:not(.is-ready) .cover__ring--2 {
  width: clamp(170px, 17vw, 240px);
  height: clamp(170px, 17vw, 240px);
}

.cover:not(.is-ready) .cover__ring--3 {
  width: clamp(260px, 27vw, 390px);
  height: clamp(260px, 27vw, 390px);
}

::view-transition-group(cover-stage) {
  animation-duration: 0.8s;
  animation-timing-function: cubic-bezier(0.2, 0.75, 0.2, 1);
}

::view-transition-old(root),
::view-transition-new(root) {
  animation-duration: 0.6s;
}

@keyframes ring-in {
  to {
    opacity: 1;
    transform: translate(-50%, -50%) scale(1);
  }
}

@keyframes cover-orbit {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

@keyframes cover-pulse {
  0%,
  100% {
    opacity: 0.65;
  }
  50% {
    opacity: 1;
  }
}

@media (max-width: 980px) {
  .cover__subhead {
    grid-template-columns: minmax(0, 1fr) minmax(0, 27rem);
    gap: 1.5rem;
  }

  .cover__stage {
    grid-template-columns: minmax(0, 210px) minmax(260px, 1fr) minmax(0, 210px);
    --stage-gap: 1.5rem;
  }

  .cover__label--observe {
    left: 0;
  }

  .cover__label--act {
    right: 0;
  }
}

@media (max-width: 760px) {
  .cover__subhead {
    grid-template-columns: minmax(0, 1fr);
    gap: 0.5rem;
    margin-top: 0.9rem;
  }

  .cover__statement {
    justify-self: start;
    max-width: 32rem;
    font-size: 0.82rem;
    text-align: left;
  }

  .cover__title {
    font-size: clamp(1.3rem, 5.7vw, 2.2rem);
  }

  .cover:not(.is-ready) .cover__stage {
    grid-template-columns: 1fr 1fr;
    grid-template-rows: auto auto;
    align-content: center;
    gap: 1.4rem;
    padding: 2rem 1rem;
  }

  .cover:not(.is-ready) .cover__portrait {
    width: min(40vw, 210px);
  }

  .cover:not(.is-ready) .cover__rail {
    grid-column: 1 / -1;
    height: 190px;
  }

  .cover:not(.is-ready) .cover__ring--1 {
    width: 84px;
    height: 84px;
  }

  .cover:not(.is-ready) .cover__ring--2 {
    width: 124px;
    height: 124px;
  }

  .cover:not(.is-ready) .cover__ring--3 {
    width: 168px;
    height: 168px;
  }

  .cover__stage {
    grid-template-columns: 1fr 1fr;
    align-content: center;
    gap: 1.2rem;
    padding-block: 1.6rem;
  }

  .cover__portrait {
    width: min(38vw, 150px);
    justify-self: center;
  }

  .cover__portrait--human {
    grid-column: 1;
    grid-row: 1;
  }

  .cover__portrait--robot {
    grid-column: 2;
    grid-row: 1;
  }

  .cover__portrait-caption {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.2rem;
    margin-top: 0.55rem;
    font-family: var(--ff-mono);
    text-align: center;
    text-transform: uppercase;
  }

  .cover__portrait-caption span {
    font-size: 0.5rem;
    letter-spacing: 0.12em;
    color: var(--c-blue);
  }

  .cover__portrait--robot .cover__portrait-caption span {
    color: var(--c-teal);
  }

  .cover__portrait-caption em {
    font-size: 0.4rem;
    font-style: normal;
    letter-spacing: 0.05em;
    color: var(--ink-mute);
  }

  .cover__portrait::after {
    display: none;
  }

  .cover__rail {
    grid-column: 1 / -1;
    grid-row: 2;
    height: 136px;
  }

  .cover__label {
    display: none;
  }

  .cover__ring--3 {
    width: 118px;
    height: 118px;
  }

  .cover__ring--2 {
    width: 92px;
    height: 92px;
  }

  .cover__ring--1 {
    width: 64px;
    height: 64px;
  }

  .cover__clock-label {
    bottom: calc(50% - 78px);
    font-size: 0.4rem;
  }

  .cover__bottom {
    grid-template-columns: 1fr 1fr;
    gap: 1rem;
  }

  .cover__stat--human {
    grid-column: 1;
    grid-row: 1;
  }

  .cover__stat--robot {
    grid-column: 2;
    grid-row: 1;
  }

  .cover__center {
    grid-column: 1 / -1;
    grid-row: 2;
    justify-self: start;
    text-align: left;
  }

  .cover__next {
    margin-top: 0.45rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cover__ring {
    opacity: 1;
    transform: translate(-50%, -50%) scale(1);
    animation: none;
  }

  .cover__orbit,
  .cover__orbit-dot {
    animation: none;
  }

  .cover__head,
  .cover__bottom,
  .cover__label,
  .cover__portrait-caption,
  .cover__node em,
  .cover__clock-label {
    transition: none;
  }
}
</style>
