<script setup lang="ts">
import { BELIEF } from '@/content'
import { useI18n } from '@/composables/useI18n'
import SectionHead from '@/components/SectionHead.vue'

const { t } = useI18n()
</script>

<template>
  <section id="belief" class="section belief">
    <div class="shell">
      <SectionHead
        :num="BELIEF.num"
        :kicker="BELIEF.kicker"
        :title="BELIEF.title"
        :aside="BELIEF.aside"
      />

      <div class="path">
        <figure class="path__figure path__figure--human">
          <span class="path__portrait">
            <img :src="'img/cover-human.jpg'" alt="HumanCOIN instrumented participant with headband and hand sensors" />
          </span>
          <figcaption>
            <span class="path__label">{{ t(BELIEF.observe) }}</span>
            <span class="path__meta">{{ BELIEF.signals }}</span>
          </figcaption>
        </figure>

        <div class="path__track">
          <svg class="path__drawing" viewBox="0 0 700 200" aria-hidden="true">
            <line class="path__baseline" x1="18" y1="100" x2="682" y2="100" />

            <g class="path__signals">
              <path d="M22 72C82 42 126 92 176 70S258 58 326 100" />
              <path d="M22 100C78 78 132 122 184 100S278 78 326 100" />
              <path d="M22 128C82 158 126 108 176 130S258 142 326 100" />
              <circle cx="22" cy="72" r="2" />
              <circle cx="22" cy="100" r="2" />
              <circle cx="22" cy="128" r="2" />
            </g>

            <g class="path__trajectory">
              <path d="M374 100C430 62 480 48 538 76S628 134 678 100" />
              <circle cx="374" cy="100" r="2" />
              <circle cx="438" cy="70" r="2" />
              <circle cx="508" cy="65" r="2" />
              <circle cx="578" cy="92" r="2" />
              <circle cx="642" cy="116" r="2" />
              <circle cx="678" cy="100" r="2" />
            </g>

            <g class="path__clock">
              <circle class="path__clock-ring" cx="350" cy="100" r="23" />
              <circle class="path__clock-orbit" cx="350" cy="100" r="32" />
              <path class="path__clock-tick" d="M350 72V77M350 123V128M322 100H327M373 100H378M330 80L334 84M366 116L370 120M370 80L366 84M334 116L330 120" />
            </g>
          </svg>

          <span class="path__node">
            <b>z</b>
            <em>{{ t(BELIEF.intent) }}</em>
          </span>
          <span class="path__clock-label">{{ t(BELIEF.clock) }}</span>
        </div>

        <figure class="path__figure path__figure--robot">
          <span class="path__portrait">
            <img :src="'img/cover-robot.jpg'" alt="RoboCOIN bimanual embodiments" />
          </span>
          <figcaption>
            <span class="path__label">{{ t(BELIEF.act) }}</span>
            <span class="path__meta">{{ t(BELIEF.embodiments) }}</span>
          </figcaption>
        </figure>
      </div>

      <p class="path__caption">{{ t(BELIEF.caption) }}</p>
    </div>
  </section>
</template>

<style scoped>
.path {
  display: grid;
  grid-template-columns: 160px minmax(0, 1fr) 160px;
  align-items: center;
  gap: clamp(1.5rem, 3.5vw, 3.5rem);
  padding-top: clamp(1.6rem, 3vw, 2.4rem);
  border-top: 1px solid var(--line);
}

.path__figure {
  --portrait: 160px;

  position: relative;
  margin: 0;
  min-width: 0;
}

.path__figure::after {
  position: absolute;
  top: calc(var(--portrait) / 2);
  width: clamp(1.5rem, 3.5vw, 3.5rem);
  height: 1px;
  background: var(--line);
  content: '';
}

.path__figure--human::after {
  left: 100%;
}

.path__figure--robot::after {
  right: 100%;
}

.path__portrait {
  display: block;
  width: var(--portrait);
  height: var(--portrait);
  overflow: hidden;
  border-radius: 50%;
  background: var(--surface);
}

.path__portrait img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 50% 38%;
  filter: saturate(0.9) contrast(0.96) brightness(1.04);
}

.path__figure--robot .path__portrait img {
  object-position: 50% 45%;
}

.path__figure figcaption {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  margin-top: 0.75rem;
  text-align: center;
}

.path__label {
  font-family: var(--ff-mono);
  font-size: 0.56rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.path__figure--human .path__label {
  color: var(--c-blue);
}

.path__figure--robot .path__label {
  color: var(--c-teal);
}

.path__meta {
  font-family: var(--ff-mono);
  font-size: 0.48rem;
  letter-spacing: 0.06em;
  line-height: 1.45;
  text-transform: uppercase;
  color: var(--ink-mute);
}

.path__track {
  position: relative;
  min-width: 0;
  aspect-ratio: 3.5 / 1;
}

.path__drawing {
  display: block;
  width: 100%;
  height: 100%;
  overflow: visible;
}

.path__baseline {
  stroke: var(--line);
  stroke-width: 0.8;
  stroke-dasharray: 2 7;
}

.path__signals {
  fill: none;
  stroke: var(--c-blue);
  stroke-width: 0.8;
  stroke-linecap: round;
  opacity: 0.62;
}

.path__signals circle {
  fill: var(--paper);
  stroke: var(--c-blue);
  stroke-width: 0.7;
}

.path__trajectory {
  fill: none;
  stroke: var(--c-teal);
  stroke-width: 0.9;
  stroke-linecap: round;
  opacity: 0.72;
}

.path__trajectory circle {
  fill: var(--paper);
  stroke: var(--c-teal);
  stroke-width: 0.7;
}

.path__clock-ring {
  fill: none;
  stroke: var(--line-strong);
  stroke-width: 0.8;
}

.path__clock-orbit {
  fill: none;
  stroke: var(--line-strong);
  stroke-width: 0.6;
  stroke-dasharray: 1 4;
  opacity: 0.6;
}

.path__clock-tick {
  fill: none;
  stroke: var(--ink-mute);
  stroke-width: 0.65;
  opacity: 0.6;
}

.path__node {
  position: absolute;
  top: 50%;
  left: 50%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 46px;
  height: 46px;
  border-radius: 50%;
  background: var(--paper);
  transform: translate(-50%, -50%);
  text-align: center;
}

.path__node b {
  font-family: var(--ff-display);
  font-size: 1.15rem;
  font-style: italic;
  font-weight: 400;
  line-height: 1;
  color: var(--ink);
}

.path__node em {
  margin-top: 0.15rem;
  font-family: var(--ff-mono);
  font-size: 0.35rem;
  font-style: normal;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--ink-mute);
}

.path__clock-label {
  position: absolute;
  bottom: 0;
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

.path__caption {
  max-width: 52rem;
  margin-top: 1.5rem;
  font-size: 0.9rem;
  line-height: 1.6;
  color: var(--ink-soft);
}

@media (max-width: 900px) {
  .path {
    grid-template-columns: 132px minmax(0, 1fr) 132px;
    gap: 1.5rem;
  }

  .path__figure {
    --portrait: 132px;
  }
}

@media (max-width: 700px) {
  .path {
    grid-template-columns: minmax(0, 1fr);
    gap: 1.4rem;
    justify-items: center;
  }

  .path__track {
    width: 100%;
    order: 2;
  }

  .path__figure--human {
    order: 1;
  }

  .path__figure--robot {
    order: 3;
  }

  .path__portrait {
    width: 140px;
    height: 140px;
  }

  .path__caption {
    text-align: center;
  }
}

@media (prefers-reduced-motion: reduce) {
  .path__portrait img {
    transition: none;
  }
}
</style>
