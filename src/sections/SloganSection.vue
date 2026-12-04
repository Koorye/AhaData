<script setup lang="ts">
import { SLOGAN } from '@/content'
import { useI18n } from '@/composables/useI18n'

const { t } = useI18n()
</script>

<template>
  <section id="top" class="slogan">
    <div class="shell">
      <p class="kicker">{{ SLOGAN.kicker }}</p>

      <h1 v-reveal class="slogan__title">{{ t(SLOGAN.title) }}</h1>

      <a v-reveal="90" class="slogan__scroll" href="#belief">
        {{ t(SLOGAN.scroll) }} <span aria-hidden="true">↓</span>
      </a>

      <div class="slogan__foot">
        <span>{{ t(SLOGAN.footLeft) }}</span>
        <span>{{ t(SLOGAN.footRight) }}</span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.slogan {
  padding-block: clamp(4.5rem, 10vw, 7.5rem) clamp(2rem, 4vw, 3rem);
  background: var(--hero-gradient);
  border-bottom: 1px solid var(--line);
}

.slogan__title {
  max-width: none;
  margin-top: 1.4rem;
  font-size: clamp(1.35rem, 6vw, 4.6rem);
  font-weight: 400;
  letter-spacing: -0.055em;
  line-height: 1;
  white-space: nowrap;
  color: var(--ink);
}

.slogan__scroll {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  margin-top: 1.8rem;
  padding-bottom: 3px;
  border-bottom: 1px solid var(--line-strong);
  font-family: var(--ff-mono);
  font-size: 0.55rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--ink-soft);
  transition: color var(--dur-1) var(--ease), border-color var(--dur-1) var(--ease);
}

.slogan__scroll span {
  color: var(--c-blue);
  transition: transform var(--dur-2) var(--ease);
}

.slogan__scroll:hover {
  color: var(--ink);
  border-color: var(--ink-mute);
}

.slogan__scroll:hover span {
  transform: translateY(3px);
}

.slogan__foot {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  margin-top: clamp(3rem, 6vw, 5rem);
  padding-top: 0.75rem;
  border-top: 1px solid var(--line);
  font-family: var(--ff-mono);
  font-size: 0.52rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--ink-mute);
}

@media (max-width: 640px) {
  .slogan__foot {
    flex-direction: column;
    gap: 0.4rem;
  }
}
</style>
