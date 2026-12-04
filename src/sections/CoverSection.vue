<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { BELIEF, HUMAN_COIN, ROBO_COIN, SLOGAN } from '@/content'
import { useI18n } from '@/composables/useI18n'

const props = defineProps<{ ready: boolean; revisit?: boolean }>()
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
const railEl = ref<HTMLElement | null>(null)
const intentEl = ref<HTMLElement | null>(null)
const ringOuterEl = ref<HTMLElement | null>(null)
const ringMiddleEl = ref<HTMLElement | null>(null)
const ringInnerEl = ref<HTMLElement | null>(null)

function wait(ms: number) {
  return new Promise((resolve) => window.setTimeout(resolve, ms))
}

let flowFrame = 0
let flowStarted = 0
let flowVisible = true
let profileTimer = 0

type FlowProfile = {
  cycle: number
  reachClock: number
  holdEnd: number
  reachRobot: number
}

const FAST_PROFILE: FlowProfile = {
  cycle: 4200,
  reachClock: 900,
  holdEnd: 1100,
  reachRobot: 2000,
}

const SLOW_PROFILE: FlowProfile = {
  cycle: 5200,
  reachClock: 1450,
  holdEnd: 1800,
  reachRobot: 3200,
}

const FLOW_END_FADE = 260

let flowProfile: FlowProfile = props.revisit ? SLOW_PROFILE : FAST_PROFILE

function easeInOutCubic(value: number) {
  return value < 0.5
    ? 4 * value * value * value
    : 1 - Math.pow(-2 * value + 2, 3) / 2
}

function easeInCubic(value: number) {
  return value * value * value
}

function clamp01(value: number) {
  return Math.min(1, Math.max(0, value))
}

function inverseEaseInOutCubic(value: number) {
  return value < 0.5
    ? Math.cbrt(value / 4)
    : 1 - Math.cbrt(2 * (1 - value)) / 2
}

function timeAtX(x: number) {
  if (x <= 50) {
    return inverseEaseInOutCubic(clamp01(x / 50)) * flowProfile.reachClock
  }
  return flowProfile.holdEnd + Math.cbrt(clamp01((x - 50) / 50)) * (flowProfile.reachRobot - flowProfile.holdEnd)
}

type RingTiming = { enter: number; exit: number }
let ringTimings: RingTiming[] = []

function measureRingTimings() {
  const rail = railEl.value
  if (!rail) return
  const width = rail.clientWidth
  if (!width) return
  const outerRing = ringOuterEl.value
  if (outerRing) {
    rail.style.setProperty('--outer-ring-radius', `${outerRing.getBoundingClientRect().width / 2}px`)
  }
  ringTimings = [ringOuterEl.value, ringMiddleEl.value, ringInnerEl.value]
    .filter((el): el is HTMLElement => Boolean(el))
    .map((el) => {
      const radiusPercent = (el.getBoundingClientRect().width / 2 / width) * 100
      const left = clamp01((50 - radiusPercent) / 100) * 100
      const right = clamp01((50 + radiusPercent) / 100) * 100
      return { enter: timeAtX(left), exit: timeAtX(right) }
    })
}

function onResize() {
  measureRingTimings()
}

function onFlowFrame(now: number) {
  if (!flowStarted) flowStarted = now
  const elapsed = (now - flowStarted) % flowProfile.cycle

  let x = 0
  let opacity = 0
  let scale = 1

  if (elapsed < flowProfile.reachClock) {
    const progress = elapsed / flowProfile.reachClock
    const eased = easeInOutCubic(progress)
    x = eased * 50
    opacity = Math.min(1, elapsed / 180)
    scale = 0.72 + eased * 0.28
  } else if (elapsed < flowProfile.holdEnd) {
    x = 50
    opacity = 1
    scale = 1
  } else if (elapsed < flowProfile.reachRobot) {
    const progress = (elapsed - flowProfile.holdEnd) / (flowProfile.reachRobot - flowProfile.holdEnd)
    const eased = easeInCubic(progress)
    x = 50 + eased * 50
    opacity = 1
    scale = 1 + Math.sin(progress * Math.PI) * 0.08
  } else if (elapsed < flowProfile.reachRobot + FLOW_END_FADE) {
    x = 100
    opacity = 1 - (elapsed - flowProfile.reachRobot) / FLOW_END_FADE
    scale = 0.9
  } else {
    x = 100
    opacity = 0
  }

  railEl.value?.style.setProperty('--flow-x', `${x}%`)
  railEl.value?.style.setProperty('--flow-opacity', `${opacity}`)
  railEl.value?.style.setProperty('--flow-scale', `${scale}`)
  railEl.value?.style.setProperty('--time-progress', `${x / 100}`)

  const intentActive =
    elapsed >= flowProfile.reachClock - 80 &&
    elapsed <= flowProfile.holdEnd + 320
  intentEl.value?.classList.toggle('is-lit', intentActive)

  const rings = [ringOuterEl.value, ringMiddleEl.value, ringInnerEl.value]

  for (const [index, ring] of rings.entries()) {
    if (!ring) continue
    const timing = ringTimings[index]
    if (!timing) continue

    const active = elapsed >= timing.enter && elapsed <= timing.exit
    const progress = active
      ? clamp01((elapsed - timing.enter) / (timing.exit - timing.enter))
      : 0
    const angle = easeInOutCubic(progress) * 180
    const splitOpacity = active ? 0.92 : 0
    const mergeOpacity = elapsed >= timing.exit && elapsed < timing.exit + 220
      ? Math.max(0, 1 - (elapsed - timing.exit) / 220)
      : 0

    ring.style.setProperty('--split-angle', `${angle}deg`)
    ring.style.setProperty('--split-opacity', `${splitOpacity}`)
    ring.style.setProperty('--merge-opacity', `${mergeOpacity}`)
  }

  if (flowVisible) flowFrame = requestAnimationFrame(onFlowFrame)
}

function startFlow() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  flowStarted = 0
  flowVisible = true
  flowFrame = requestAnimationFrame(onFlowFrame)
}

function stopFlow() {
  flowVisible = false
  cancelAnimationFrame(flowFrame)
  flowFrame = 0
  intentEl.value?.classList.remove('is-lit')
}

function onVisibilityChange() {
  if (document.hidden) {
    stopFlow()
  } else if (!flowFrame && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    flowStarted = 0
    flowVisible = true
    flowFrame = requestAnimationFrame(onFlowFrame)
  }
}

watch(
  () => props.ready,
  (isReady) => {
    if (!isReady || flowProfile === SLOW_PROFILE) return
    const switchToSlow = () => {
      if (flowProfile === SLOW_PROFILE) return
      flowProfile = SLOW_PROFILE
      measureRingTimings()
      // Keep the completed launch parked at the robot while the slow profile loads.
      flowStarted = performance.now() - flowProfile.reachRobot
    }
    profileTimer = window.setTimeout(switchToSlow, FLOW_END_FADE + 30)
  },
)

onMounted(() => {
  measureRingTimings()
  startFlow()
  document.addEventListener('visibilitychange', onVisibilityChange)
  window.addEventListener('resize', onResize)
})

onBeforeUnmount(() => {
  stopFlow()
  window.clearTimeout(profileTimer)
  document.removeEventListener('visibilitychange', onVisibilityChange)
  window.removeEventListener('resize', onResize)
})

onMounted(async () => {
  if (props.revisit) {
    emit('ready')
    return
  }

  const images = [humanImage.value, robotImage.value]
    .filter((image): image is HTMLImageElement => Boolean(image))
    .map((image) => image.decode().catch(() => undefined))

  const assetsReady = Promise.race([
    Promise.all([...images, document.fonts.ready]),
    wait(4200),
  ])
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const firstLaunchDone = wait(reduced ? 500 : FAST_PROFILE.reachRobot)

  await Promise.all([assetsReady, firstLaunchDone])
  emit('ready')
})
</script>

<template>
  <section id="top" class="cover" :class="{ 'is-ready': props.ready, 'is-revisit': props.revisit }">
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

      <div ref="railEl" class="cover__rail">
        <div class="cover__timeline" aria-hidden="true">
          <span class="cover__timeline-label cover__timeline-label--before">before</span>
          <span class="cover__timeline-label cover__timeline-label--now">now</span>
          <span class="cover__timeline-label cover__timeline-label--after">after</span>
          <span class="cover__ruler" />
          <span class="cover__timeline-value cover__timeline-value--before">t−1</span>
          <span class="cover__timeline-value cover__timeline-value--now">t</span>
          <span class="cover__timeline-value cover__timeline-value--after">t+1</span>
          <span class="cover__time-scan" />
          <span class="cover__time-flow" />
          <span class="cover__time-grid" />
        </div>

        <span class="cover__line" aria-hidden="true" />
        <span class="cover__launch" aria-hidden="true" />

        <span class="cover__rings" aria-hidden="true">
          <span ref="ringInnerEl" class="cover__ring cover__ring--1">
            <span class="cover__split cover__split--cw"><i /></span>
            <span class="cover__split cover__split--ccw"><i /></span>
            <span class="cover__merge" />
          </span>
          <span ref="ringMiddleEl" class="cover__ring cover__ring--2">
            <span class="cover__split cover__split--cw"><i /></span>
            <span class="cover__split cover__split--ccw"><i /></span>
            <span class="cover__merge" />
          </span>
          <span ref="ringOuterEl" class="cover__ring cover__ring--3">
            <span class="cover__split cover__split--cw"><i /></span>
            <span class="cover__split cover__split--ccw"><i /></span>
            <span class="cover__merge" />
          </span>
        </span>

        <span ref="intentEl" class="cover__node">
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
  position: relative;
  display: flex;
  flex-direction: column;
  min-height: 0;
  margin-top: calc(var(--nav-h) * -1);
  padding-top: calc(var(--nav-h) + clamp(2rem, 4.5vh, 3.5rem));
  padding-bottom: clamp(1.4rem, 3vh, 2rem);
  overflow: hidden;
  isolation: isolate;
  background: var(--cover-flow-gradient);
}

.cover::before {
  position: absolute;
  z-index: 0;
  inset: -18%;
  background:
    radial-gradient(52% 48% at 18% 12%, var(--cover-aurora-a), transparent 72%),
    radial-gradient(44% 42% at 78% 8%, var(--cover-aurora-b), transparent 74%);
  content: '';
  filter: blur(28px);
  -webkit-mask-image: linear-gradient(to bottom, #000 0 38%, transparent 78%);
  mask-image: linear-gradient(to bottom, #000 0 38%, transparent 78%);
  animation: cover-drift 24s ease-in-out infinite alternate;
  pointer-events: none;
}

.cover > * {
  position: relative;
  z-index: 1;
}

.cover__head {
  flex: none;
}

.cover__title {
  max-width: none;
  margin-top: 1.25rem;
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
}

.cover__belief {
  font-family: var(--ff-mono);
  font-size: 0.76rem;
  letter-spacing: 0.12em;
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
  padding-top: clamp(1.5rem, 3vh, 2.5rem);
  padding-bottom: clamp(3rem, 6vh, 4.5rem);
}

.cover__portrait {
  position: relative;
  top: 12%;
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
  position: absolute;
  right: 0;
  bottom: calc(100% + 14px);
  left: 0;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.28rem;
  font-family: var(--ff-mono);
  text-transform: uppercase;
}

.cover__portrait-caption span {
  font-size: 0.68rem;
  letter-spacing: 0.12em;
  color: var(--c-blue);
}

.cover__portrait--robot .cover__portrait-caption {
  align-items: flex-end;
  text-align: right;
}

.cover__portrait--robot .cover__portrait-caption span {
  color: var(--c-teal);
}

.cover__portrait-caption em {
  font-size: 0.54rem;
  font-style: normal;
  letter-spacing: 0.06em;
  color: var(--ink-mute);
}

.cover__rail {
  position: relative;
  align-self: center;
  min-width: 0;
  height: 380px;
}

.cover__timeline {
  position: absolute;
  z-index: 1;
  top: 0;
  right: 0;
  left: 0;
  height: 78px;
  font-family: var(--ff-mono);
  font-size: 0.58rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--ink-mute);
}

.cover__timeline-label,
.cover__timeline-value {
  position: absolute;
  line-height: 1;
}

.cover__timeline-label {
  top: 0;
}

.cover__timeline-label--before,
.cover__timeline-value--before {
  left: 0;
}

.cover__timeline-label--now,
.cover__timeline-value--now {
  left: 50%;
  transform: translateX(-50%);
}

.cover__timeline-label--after,
.cover__timeline-value--after {
  right: 0;
}

.cover__ruler {
  position: absolute;
  top: 28px;
  right: 0;
  left: 0;
  height: 7px;
  border-top: 1px solid var(--line-strong);
  background-image: repeating-linear-gradient(to right, var(--line-strong) 0 1px, transparent 1px 9px);
  background-repeat: no-repeat;
  background-position: 0 0;
  background-size: 100% 4px;
  opacity: 0.72;
}

.cover__timeline-value {
  top: 38px;
}

.cover__time-grid {
  position: absolute;
  top: 28px;
  right: 0;
  bottom: 0;
  left: 0;
  border-right: 1px solid var(--line);
  background-image: linear-gradient(to right, var(--line) 1px, transparent 1px);
  background-size: 50% 100%;
  opacity: 0.62;
  pointer-events: none;
}

.cover__time-scan {
  position: absolute;
  z-index: 1;
  top: 28px;
  right: 0;
  left: 0;
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--c-blue));
  opacity: 0.78;
  transform: scaleX(var(--time-progress, 0));
  transform-origin: left center;
  pointer-events: none;
}

.cover__time-flow {
  position: absolute;
  z-index: 2;
  top: 28px;
  left: var(--flow-x, 0%);
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--c-blue);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--c-blue) 15%, transparent), 0 0 12px 4px color-mix(in srgb, var(--c-blue) 55%, transparent);
  opacity: var(--flow-opacity, 0);
  transform: translate(-50%, -50%);
  pointer-events: none;
}

.cover__time-flow::before {
  position: absolute;
  top: 50%;
  right: 4px;
  width: 30px;
  height: 1px;
  background: linear-gradient(270deg, var(--c-blue), transparent);
  content: '';
  opacity: 0.7;
  transform: translateY(-50%);
}

.cover__line {
  position: absolute;
  top: 62%;
  right: 0;
  left: 0;
  height: 1px;
  background: var(--line-strong);
  opacity: 0.85;
}

.cover__launch {
  position: absolute;
  z-index: 6;
  top: 62%;
  left: var(--flow-x, 0%);
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--c-blue);
  box-shadow: 0 0 0 4px color-mix(in srgb, var(--c-blue) 14%, transparent), 0 0 18px 6px color-mix(in srgb, var(--c-blue) 48%, transparent);
  opacity: var(--flow-opacity, 0);
  transform: translate(-50%, -50%) scale(var(--flow-scale, 1));
  pointer-events: none;
  will-change: left, opacity, transform;
}

.cover__launch::before {
  position: absolute;
  top: 50%;
  right: 6px;
  width: clamp(42px, 5vw, 84px);
  height: 1.5px;
  background: linear-gradient(270deg, var(--c-blue), transparent);
  content: '';
  opacity: 0.8;
  transform: translateY(-50%);
}

.cover__rings {
  position: absolute;
  z-index: 3;
  inset: 0;
  pointer-events: none;
}

.cover__ring {
  position: absolute;
  top: 62%;
  left: 50%;
  border: 1px solid var(--line-strong);
  border-radius: 50%;
  opacity: 0;
  transform: translate(-50%, -50%) scale(0.72);
  animation: ring-in 0.7s var(--ease) forwards;
}

.cover.is-revisit .cover__ring {
  opacity: 1;
  transform: translate(-50%, -50%) scale(1);
  animation: none;
}

.cover__ring--1 {
  width: clamp(80px, 7vw, 108px);
  height: clamp(80px, 7vw, 108px);
  --orbit-color: var(--c-blue);
  animation-delay: 0.12s;
}

.cover__ring--2 {
  width: clamp(136px, 12vw, 184px);
  height: clamp(136px, 12vw, 184px);
  --orbit-color: var(--c-teal);
  border-width: 1.5px;
  border-color: color-mix(in srgb, var(--c-blue) 32%, var(--line-strong));
  animation-delay: 0.42s;
}

.cover__ring--3 {
  width: clamp(210px, 20vw, 310px);
  height: clamp(210px, 20vw, 310px);
  --orbit-color: var(--ink-mute);
  border-width: 2px;
  border-color: color-mix(in srgb, var(--line-strong) 86%, var(--c-blue));
  animation-delay: 0.72s;
}

.cover__split {
  position: absolute;
  z-index: 2;
  inset: 0;
  border-radius: 50%;
  opacity: var(--split-opacity, 0);
  transform: rotate(var(--split-angle, 0deg));
  pointer-events: none;
}

.cover__split--ccw {
  transform: rotate(calc(var(--split-angle, 0deg) * -1));
}

.cover__split i {
  position: absolute;
  top: 50%;
  left: -3px;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--orbit-color, var(--c-blue));
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--orbit-color, var(--c-blue)) 16%, transparent), 0 0 12px 4px color-mix(in srgb, var(--orbit-color, var(--c-blue)) 42%, transparent);
  transform: translateY(-50%);
}

.cover__merge {
  position: absolute;
  z-index: 3;
  top: 50%;
  right: -6px;
  width: 13px;
  height: 13px;
  border-radius: 50%;
  background: var(--orbit-color, var(--c-blue));
  box-shadow: 0 0 0 4px color-mix(in srgb, var(--orbit-color, var(--c-blue)) 18%, transparent), 0 0 16px 5px color-mix(in srgb, var(--orbit-color, var(--c-blue)) 48%, transparent);
  opacity: var(--merge-opacity, 0);
  transform: translateY(-50%);
  pointer-events: none;
}

.cover__node {
  position: absolute;
  z-index: 5;
  top: 62%;
  left: 50%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border: 1px solid transparent;
  border-radius: 50%;
  background: var(--paper);
  transform: translate(-50%, -50%);
  text-align: center;
  transition: background-color 0.28s var(--ease), border-color 0.28s var(--ease), box-shadow 0.28s var(--ease);
}

.cover__node.is-lit {
  border-color: color-mix(in srgb, var(--c-blue) 58%, transparent);
  background: color-mix(in srgb, var(--c-blue) 7%, var(--paper));
  box-shadow: 0 0 0 4px color-mix(in srgb, var(--c-blue) 12%, transparent), 0 0 28px 8px color-mix(in srgb, var(--c-blue) 36%, transparent);
}

.cover__node.is-lit b,
.cover__node.is-lit em {
  color: var(--c-blue);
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
  font-size: 0.4rem;
  font-style: normal;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--ink-mute);
}

.cover__clock-label {
  position: absolute;
  z-index: 2;
  top: calc(62% + var(--outer-ring-radius, 155px) + 16px);
  left: 50%;
  padding: 0 0.35rem;
  background: var(--paper);
  transform: translateX(-50%);
  font-family: var(--ff-mono);
  font-size: 0.56rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--ink-mute);
  white-space: nowrap;
}

.cover__bottom {
  display: grid;
  flex: none;
  grid-template-columns: max-content minmax(0, 1fr) max-content;
  gap: clamp(1.5rem, 4vw, 4rem);
  align-items: end;
  padding-top: 0.9rem;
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
  font-size: 0.76rem;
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
  font-size: 0.58rem;
  font-style: normal;
  letter-spacing: 0.06em;
  color: var(--ink-mute);
}

.cover__center {
  justify-self: center;
  min-width: 0;
  max-width: none;
  text-align: center;
}

.cover__caption {
  font-size: clamp(0.55rem, 0.4vw + 0.42rem, 0.86rem);
  line-height: 1.55;
  color: var(--ink-soft);
  white-space: nowrap;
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
.cover__portrait-caption,
.cover__timeline-label,
.cover__timeline-value,
.cover__node em,
.cover__clock-label {
  transition: opacity 0.7s var(--ease), transform 0.7s var(--ease);
}

.cover:not(.is-ready) .cover__head,
.cover:not(.is-ready) .cover__bottom,
.cover:not(.is-ready) .cover__portrait-caption,
.cover:not(.is-ready) .cover__timeline-label,
.cover:not(.is-ready) .cover__timeline-value,
.cover:not(.is-ready) .cover__node em,
.cover:not(.is-ready) .cover__clock-label {
  opacity: 0;
  transform: translateY(8px);
  pointer-events: none;
}

.cover:not(.is-ready) .cover__node.is-lit em {
  opacity: 1;
  transform: none;
  pointer-events: none;
}

@keyframes cover-drift {
  from {
    transform: translate3d(-2.5%, 1%, 0) scale(1.02);
  }
  to {
    transform: translate3d(3%, -2%, 0) scale(1.1);
  }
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

  .cover__stage {
    grid-template-columns: 1fr 1fr;
    align-content: center;
    gap: 1.2rem;
    padding-block: 1.6rem;
  }

  .cover__portrait {
    top: 0;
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
    position: static;
    align-items: center;
    gap: 0.2rem;
    margin-top: 0.55rem;
    text-align: center;
  }

  .cover__portrait--robot .cover__portrait-caption {
    align-items: center;
  }

  .cover__portrait-caption span {
    font-size: 0.58rem;
  }

  .cover__portrait-caption em {
    font-size: 0.46rem;
    letter-spacing: 0.05em;
  }

  .cover__portrait::after {
    display: none;
  }

  .cover__timeline {
    height: 62px;
    font-size: 0.52rem;
  }

  .cover__rail {
    grid-column: 1 / -1;
    grid-row: 2;
    height: 220px;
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
    font-size: 0.46rem;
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
  .cover::before {
    animation: none;
  }

  .cover__launch,
  .cover__split,
  .cover__merge,
  .cover__time-flow,
  .cover__time-scan {
    display: none;
  }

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
