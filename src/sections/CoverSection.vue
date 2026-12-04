<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { BELIEF, SLOGAN } from '@/content'
import { useI18n } from '@/composables/useI18n'

const props = defineProps<{ ready: boolean }>()
const emit = defineEmits<{ ready: [] }>()
const { t } = useI18n()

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
    wait(4200),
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
      <p class="cover__belief">{{ t(BELIEF.kicker) }}</p>
    </div>

    <div class="cover__stage">
      <figure class="cover__portrait cover__portrait--human">
        <span class="cover__frame">
          <img
            ref="humanImage"
            :src="'img/cover-mannequin.jpg'"
            alt="Featureless mannequin wearing an EEG headband and a sensor glove"
          />
        </span>
        <figcaption class="cover__portrait-caption">
          <span>{{ t(BELIEF.observe) }}</span>
          <em>{{ BELIEF.signals }}</em>
        </figcaption>
      </figure>

      <div class="cover__path">
        <svg class="cover__drawing" viewBox="0 0 900 240" aria-hidden="true">
          <line class="cover__baseline" x1="0" y1="120" x2="900" y2="120" />
          <g class="cover__signals">
            <path d="M0 86C86 48 142 104 204 82S302 64 404 120" />
            <path d="M0 120C82 94 146 146 216 120S328 94 404 120" />
            <path d="M0 154C86 192 142 136 204 158S302 176 404 120" />
            <circle cx="0" cy="86" r="2.4" />
            <circle cx="0" cy="120" r="2.4" />
            <circle cx="0" cy="154" r="2.4" />
          </g>
          <g class="cover__trajectory">
            <path d="M496 120C572 80 628 66 700 94S808 158 900 120" />
            <circle cx="496" cy="120" r="2.4" />
            <circle cx="570" cy="86" r="2.4" />
            <circle cx="646" cy="80" r="2.4" />
            <circle cx="728" cy="108" r="2.4" />
            <circle cx="814" cy="144" r="2.4" />
            <circle cx="900" cy="120" r="2.4" />
          </g>
          <g class="cover__clock">
            <circle class="cover__clock-ring" cx="450" cy="120" r="25" />
            <circle class="cover__clock-orbit" cx="450" cy="120" r="34" />
            <path class="cover__clock-tick" d="M450 90V96M450 144V150M420 120H426M474 120H480M429 99L433 103M467 137L471 141M471 99L467 103M433 137L429 141" />
          </g>
        </svg>

        <span class="cover__label cover__label--observe">
          <b>{{ t(BELIEF.observe) }}</b>
          <em>{{ BELIEF.signals }}</em>
        </span>
        <span class="cover__label cover__label--act">
          <b>{{ t(BELIEF.act) }}</b>
          <em>{{ t(BELIEF.embodiments) }}</em>
        </span>

        <span class="cover__orbit" aria-hidden="true">
          <i class="cover__orbit-dot" />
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

    <div class="shell cover__foot">
      <p class="cover__caption">{{ t(BELIEF.caption) }}</p>
      <div class="cover__meta">
        <span>{{ t(SLOGAN.footLeft) }}</span>
        <span>{{ t(SLOGAN.footRight) }}</span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.cover {
  display: flex;
  flex-direction: column;
  min-height: calc(100svh - var(--nav-h));
  padding-block: clamp(2rem, 5vh, 4rem) clamp(1.3rem, 3vh, 2rem);
  overflow: hidden;
  background: var(--hero-gradient);
  border-bottom: 1px solid var(--line);
}

.cover__head {
  flex: none;
}

.cover__title {
  max-width: none;
  margin-top: 1.35rem;
  font-size: clamp(1.35rem, 5.6vw, 4.6rem);
  font-weight: 400;
  letter-spacing: -0.055em;
  line-height: 1;
  white-space: nowrap;
  color: var(--ink);
}

.cover__belief {
  margin-top: 1.3rem;
  font-family: var(--ff-mono);
  font-size: 0.54rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--ink-mute);
}

.cover__stage {
  position: relative;
  flex: 1;
  width: 100vw;
  min-height: clamp(330px, 44vh, 470px);
  margin-left: calc(50% - 50vw);
}

.cover__portrait {
  position: absolute;
  top: 50%;
  width: clamp(250px, 27vw, 400px);
  aspect-ratio: 1;
  margin: 0;
  transform: translateY(-50%);
}

.cover__portrait--human {
  left: clamp(-185px, -7.5vw, -75px);
}

.cover__portrait--robot {
  right: clamp(-185px, -7.5vw, -75px);
}

.cover__frame {
  display: block;
  width: 100%;
  height: 100%;
  overflow: hidden;
  border-radius: 50%;
  background: var(--surface);
}

.cover__frame img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.cover__portrait--human .cover__frame img {
  object-position: 50% 45%;
}

.cover__portrait--robot .cover__frame img {
  object-position: 50% 45%;
}

.cover__portrait-caption {
  display: none;
}

.cover__path {
  position: absolute;
  z-index: 3;
  top: 50%;
  right: 17%;
  left: 17%;
  height: min(42%, 190px);
  transform: translateY(-50%);
}

.cover__drawing {
  display: block;
  width: 100%;
  height: 100%;
  overflow: visible;
}

.cover__baseline {
  stroke: var(--line-strong);
  stroke-width: 0.8;
  stroke-dasharray: 2 7;
  opacity: 0.75;
}

.cover__signals {
  fill: none;
  stroke: var(--c-blue);
  stroke-width: 0.8;
  stroke-linecap: round;
  opacity: 0.58;
}

.cover__signals circle {
  fill: var(--paper);
  stroke: var(--c-blue);
  stroke-width: 0.7;
}

.cover__trajectory {
  fill: none;
  stroke: var(--c-teal);
  stroke-width: 0.95;
  stroke-linecap: round;
  opacity: 0.7;
}

.cover__trajectory circle {
  fill: var(--paper);
  stroke: var(--c-teal);
  stroke-width: 0.7;
}

.cover__clock-ring {
  fill: none;
  stroke: var(--line-strong);
  stroke-width: 0.8;
}

.cover__clock-orbit {
  fill: none;
  stroke: var(--line-strong);
  stroke-width: 0.6;
  stroke-dasharray: 1 4;
  opacity: 0.55;
}

.cover__clock-tick {
  fill: none;
  stroke: var(--ink-mute);
  stroke-width: 0.65;
  opacity: 0.55;
}

.cover__label {
  position: absolute;
  z-index: 4;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  font-family: var(--ff-mono);
  text-transform: uppercase;
  pointer-events: none;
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
  top: 21%;
  left: 4%;
  color: var(--c-blue);
}

.cover__label--act {
  top: 21%;
  right: 4%;
  align-items: flex-end;
  text-align: right;
  color: var(--c-teal);
}

.cover__orbit {
  position: absolute;
  z-index: 5;
  top: 50%;
  left: 50%;
  width: 68px;
  height: 68px;
  transform: translate(-50%, -50%);
  transform-origin: center;
  animation: cover-orbit 2.2s linear infinite;
  pointer-events: none;
}

.cover.is-ready .cover__orbit {
  animation-duration: 8s;
}

.cover__orbit-dot {
  position: absolute;
  top: -3px;
  left: 50%;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--c-blue);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--c-blue) 22%, transparent), 0 0 15px 4px color-mix(in srgb, var(--c-blue) 55%, transparent);
  transform: translateX(-50%);
  animation: cover-pulse 1.8s ease-in-out infinite;
}

.cover__node {
  position: absolute;
  z-index: 6;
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
  z-index: 4;
  bottom: -0.2rem;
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

.cover__foot {
  flex: none;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 2rem;
}

.cover__caption {
  max-width: 32rem;
  font-size: 0.86rem;
  line-height: 1.55;
  color: var(--ink-soft);
}

.cover__meta {
  display: flex;
  flex: none;
  flex-direction: column;
  align-items: flex-end;
  gap: 0.2rem;
  font-family: var(--ff-mono);
  font-size: 0.45rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--ink-mute);
}

.cover__head,
.cover__foot,
.cover__label,
.cover__portrait-caption,
.cover__node em,
.cover__clock-label {
  transition: opacity 0.7s var(--ease), transform 0.7s var(--ease);
}

.cover:not(.is-ready) .cover__head,
.cover:not(.is-ready) .cover__foot,
.cover:not(.is-ready) .cover__label,
.cover:not(.is-ready) .cover__portrait-caption,
.cover:not(.is-ready) .cover__node em,
.cover:not(.is-ready) .cover__clock-label {
  opacity: 0;
  transform: translateY(8px);
  pointer-events: none;
}

@keyframes cover-orbit {
  from {
    transform: translate(-50%, -50%) rotate(0deg);
  }
  to {
    transform: translate(-50%, -50%) rotate(360deg);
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

@media (max-width: 900px) {
  .cover {
    min-height: calc(100svh - var(--nav-h));
  }

  .cover__portrait {
    width: clamp(200px, 27vw, 300px);
  }

  .cover__path {
    right: 13%;
    left: 13%;
  }

  .cover__label--observe {
    left: 1%;
  }

  .cover__label--act {
    right: 1%;
  }
}

@media (max-width: 700px) {
  .cover {
    min-height: calc(100svh - var(--nav-h));
    padding-top: 2rem;
  }

  .cover__title {
    font-size: clamp(1.3rem, 5.7vw, 2.2rem);
  }

  .cover__stage {
    display: grid;
    grid-template-columns: 1fr 1fr;
    align-content: center;
    width: auto;
    min-height: 0;
    margin: 1.4rem 0 0;
    gap: 1.2rem;
  }

  .cover__portrait {
    position: static;
    width: min(38vw, 150px);
    transform: none;
    justify-self: center;
  }

  .cover__portrait--human,
  .cover__portrait--robot {
    left: auto;
    right: auto;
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
    text-transform: uppercase;
    text-align: center;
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

  .cover__path {
    position: relative;
    top: auto;
    right: auto;
    left: auto;
    grid-column: 1 / -1;
    grid-row: 2;
    width: 100%;
    height: 110px;
    transform: none;
  }

  .cover__label {
    display: none;
  }

  .cover__clock-label {
    bottom: -1.2rem;
    font-size: 0.4rem;
  }

  .cover__foot {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.55rem;
    margin-top: 2rem;
  }

  .cover__meta {
    flex-direction: row;
    align-items: flex-start;
    gap: 1.5rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cover__orbit,
  .cover__orbit-dot {
    animation: none;
  }

  .cover__head,
  .cover__foot,
  .cover__label,
  .cover__portrait-caption,
  .cover__node em,
  .cover__clock-label {
    transition: none;
  }
}
</style>
