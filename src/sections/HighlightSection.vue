<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { HERO, HIGHLIGHT } from '@/content'
import { useI18n } from '@/composables/useI18n'
import SectionHead from '@/components/SectionHead.vue'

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
  <section id="highlight" class="section highlight">
    <div class="shell">
      <SectionHead
        :num="HIGHLIGHT.num"
        :kicker="HIGHLIGHT.kicker"
        :title="HIGHLIGHT.title"
        :aside="HIGHLIGHT.aside"
      />

      <div
        class="projects"
        :class="{ 'is-human': side === 'human', 'is-robot': side === 'robot' }"
        @mouseleave="deactivate"
      >
        <a
          class="project project--human"
          :href="human.href"
          target="_blank"
          rel="noopener noreferrer"
          @mouseenter="activate('human')"
          @focus="activate('human')"
          @blur="deactivate"
        >
          <span class="project__head">
            <span class="project__meta">
              <span class="project__index">{{ human.index }}</span>
              <span class="project__eyebrow">{{ t(HERO.axis.left) }}</span>
            </span>
            <span class="project__hint">Film on hover</span>
          </span>

          <span class="project__media">
            <img class="project__still" :src="human.media.poster" :alt="human.name" />
            <video
              ref="humanVideo"
              class="project__video"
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

          <span class="project__body">
            <span class="project__line">
              <span class="project__name">{{ human.name }}</span>
              <span class="project__stat">{{ human.stat }}</span>
            </span>
            <span class="project__note">{{ t(human.note) }}</span>
            <span class="project__action">{{ t(HERO.visit) }} <span aria-hidden="true">↗</span></span>
          </span>
        </a>

        <a
          class="project project--robot"
          :href="robot.href"
          target="_blank"
          rel="noopener noreferrer"
          @mouseenter="activate('robot')"
          @focus="activate('robot')"
          @blur="deactivate"
        >
          <span class="project__head">
            <span class="project__meta">
              <span class="project__index">{{ robot.index }}</span>
              <span class="project__eyebrow">{{ t(HERO.axis.right) }}</span>
            </span>
            <span class="project__hint">Film on hover</span>
          </span>

          <span class="project__media">
            <img class="project__still" :src="robot.media.poster" :alt="robot.name" />
            <video
              ref="robotVideo"
              class="project__video"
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

          <span class="project__body">
            <span class="project__line">
              <span class="project__name">{{ robot.name }}</span>
              <span class="project__stat">{{ robot.stat }}</span>
            </span>
            <span class="project__note">{{ t(robot.note) }}</span>
            <span class="project__action">{{ t(HERO.visit) }} <span aria-hidden="true">↗</span></span>
          </span>
        </a>
      </div>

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
.projects {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(1.25rem, 2.6vw, 2.1rem);
}

.project {
  display: flex;
  flex-direction: column;
  min-width: 0;
  color: var(--ink);
  transition: opacity var(--dur-3) var(--ease);
}

.project__head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 1rem;
  padding-bottom: 0.55rem;
  border-bottom: 1px solid var(--line);
}

.project__meta {
  display: flex;
  align-items: baseline;
  gap: 0.55rem;
  min-width: 0;
}

.project__index {
  font-family: var(--ff-mono);
  font-size: 0.48rem;
  letter-spacing: 0.08em;
  color: var(--ink-mute);
}

.project__eyebrow {
  overflow: hidden;
  font-family: var(--ff-mono);
  font-size: 0.54rem;
  letter-spacing: 0.12em;
  text-overflow: ellipsis;
  text-transform: uppercase;
  white-space: nowrap;
}

.project--human .project__eyebrow {
  color: var(--c-blue);
}

.project--robot .project__eyebrow {
  color: var(--c-teal);
}

.project__hint {
  flex: none;
  font-family: var(--ff-mono);
  font-size: 0.45rem;
  letter-spacing: 0.09em;
  text-transform: uppercase;
  color: var(--ink-mute);
}

.project__media {
  position: relative;
  display: block;
  aspect-ratio: 2 / 1;
  overflow: hidden;
  border: 1px solid var(--line-strong);
  border-radius: var(--r-md);
  background: var(--surface);
  isolation: isolate;
}

.project__still,
.project__video {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.project__still {
  z-index: 0;
  opacity: 0.91;
  filter: saturate(0.9) contrast(0.96) brightness(1.06);
  transition: transform var(--dur-4) var(--ease), opacity var(--dur-3) var(--ease), filter var(--dur-3) var(--ease);
}

.project__video {
  z-index: 1;
  opacity: 0;
  filter: saturate(0.96) contrast(0.94) brightness(1.12);
  transition: opacity var(--dur-3) var(--ease);
}

.project:hover .project__still,
.project:focus-visible .project__still {
  opacity: 1;
  transform: scale(1.015);
}

.projects.is-human .project--human .project__video,
.projects.is-robot .project--robot .project__video {
  opacity: 1;
}

.project__body {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding-top: 0.9rem;
}

.project__line {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 1rem;
  width: 100%;
}

.project__name {
  font-family: var(--ff-display);
  font-size: clamp(1.2rem, 1rem + 0.55vw, 1.4rem);
  font-weight: 600;
  letter-spacing: -0.04em;
  line-height: 1;
}

.project__stat {
  font-family: var(--ff-display);
  font-size: clamp(1.35rem, 1.05rem + 0.9vw, 1.7rem);
  font-weight: 500;
  letter-spacing: -0.05em;
  line-height: 1;
  font-variant-numeric: tabular-nums;
}

.project__note {
  margin-top: 0.55rem;
  font-family: var(--ff-mono);
  font-size: 0.55rem;
  line-height: 1.55;
  letter-spacing: 0.035em;
  text-transform: uppercase;
  color: var(--ink-mute);
}

.project__action {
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

.project__action span {
  display: inline-block;
  color: var(--ink-mute);
  transition: transform var(--dur-2) var(--ease);
}

.project:hover .project__action,
.project:focus-visible .project__action {
  color: var(--ink);
  border-color: var(--ink-mute);
}

.project:hover .project__action span,
.project:focus-visible .project__action span {
  transform: translate(2px, -2px);
}

.projects.is-human .project--robot,
.projects.is-robot .project--human {
  opacity: 0.56;
}

.highlight__foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  margin-top: 1.3rem;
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

@media (max-width: 760px) {
  .projects {
    grid-template-columns: minmax(0, 1fr);
    gap: 1.6rem;
  }

  .project__hint {
    display: none;
  }

  .highlight__foot {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.55rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .project__still,
  .project__video,
  .project__action,
  .project__action span,
  .highlight__research span {
    transition: none;
  }
}
</style>
