<script setup lang="ts">
import { computed, useId } from 'vue'

const props = defineProps<{
  points: number[]
  labels: string[]
  color: 'blue' | 'teal'
  title: string
}>()

const uid = useId()
const W = 320
const H = 88
const PAD_X = 4
const PAD_Y = 8

const max = computed(() => Math.max(...props.points, 1))
const coords = computed(() => {
  const n = props.points.length
  const span = Math.max(n - 1, 1)
  return props.points.map((value, index) => ({
    x: PAD_X + (index / span) * (W - PAD_X * 2),
    y: H - PAD_Y - (value / max.value) * (H - PAD_Y * 2),
    value,
  }))
})

const line = computed(() =>
  coords.value.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(2)},${p.y.toFixed(2)}`).join(' '),
)
const area = computed(() =>
  `${line.value} L${coords.value.at(-1)?.x.toFixed(2)},${H - PAD_Y} L${coords.value[0]?.x.toFixed(2)},${H - PAD_Y} Z`,
)
const grid = computed(() => [0.25, 0.5, 0.75].map((f) => H - PAD_Y - f * (H - PAD_Y * 2)))
const last = computed(() => coords.value.at(-1))
const colorVar = computed(() => (props.color === 'teal' ? 'var(--c-teal)' : 'var(--c-blue)'))
const startLabel = computed(() => props.labels[0] ?? '')
const endLabel = computed(() => props.labels.at(-1) ?? '')
</script>

<template>
  <figure class="trend-line">
    <svg
      :viewBox="`0 0 ${W} ${H}`"
      role="img"
      :aria-label="`${title}: cumulative download trend`"
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <linearGradient :id="`trend-fill-${uid}`" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" :stop-color="colorVar" stop-opacity="0.16" />
          <stop offset="100%" :stop-color="colorVar" stop-opacity="0" />
        </linearGradient>
      </defs>
      <g class="trend-line__grid" aria-hidden="true">
        <line v-for="y in grid" :key="y" :x1="PAD_X" :x2="W - PAD_X" :y1="y" :y2="y" />
      </g>
      <path class="trend-line__area" :d="area" :fill="`url(#trend-fill-${uid})`" />
      <path class="trend-line__stroke" :d="line" :stroke="colorVar" />
      <circle
        v-if="last"
        class="trend-line__dot"
        :cx="last.x"
        :cy="last.y"
        r="3.1"
        :fill="colorVar"
      />
    </svg>
    <figcaption class="trend-line__axis" aria-hidden="true">
      <span>{{ startLabel }}</span>
      <span>{{ endLabel }}</span>
    </figcaption>
  </figure>
</template>

<style scoped>
.trend-line {
  margin: 0.4rem 0 0;
}

.trend-line svg {
  display: block;
  width: 100%;
  height: auto;
  overflow: visible;
}

.trend-line__grid line {
  stroke: var(--line);
  stroke-width: 1;
  vector-effect: non-scaling-stroke;
}

.trend-line__stroke {
  fill: none;
  stroke-width: 1.7;
  vector-effect: non-scaling-stroke;
}

.trend-line__dot {
  stroke: var(--paper);
  stroke-width: 1.4;
  vector-effect: non-scaling-stroke;
}

.trend-line__axis {
  display: flex;
  justify-content: space-between;
  margin-top: 0.15rem;
  font-family: var(--ff-mono);
  font-size: 0.5rem;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--ink-mute);
}
</style>
