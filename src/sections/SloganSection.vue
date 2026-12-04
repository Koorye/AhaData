<script setup lang="ts">
import { SLOGAN } from '@/content'
import { useI18n } from '@/composables/useI18n'

const { t } = useI18n()
</script>

<template>
  <section id="top" class="slogan">
    <div class="shell">
      <p class="kicker">{{ SLOGAN.kicker }}</p>

      <div class="slogan__grid">
        <h1 v-reveal class="slogan__title">{{ t(SLOGAN.title) }}</h1>

        <div v-reveal="90" class="slogan__side">
          <p class="slogan__lede">{{ t(SLOGAN.lede) }}</p>
          <a class="slogan__scroll" href="#belief">
            {{ t(SLOGAN.scroll) }} <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>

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

.slogan__grid {
  display: grid;
  grid-template-columns: minmax(0, 1.25fr) minmax(0, 0.75fr);
  align-items: end;
  column-gap: clamp(2rem, 5vw, 5rem);
  margin-top: 1.4rem;
}

.slogan__title {
  max-width: 9ch;
  font-size: clamp(3.4rem, 1.3rem + 6.5vw, 7.2rem);
  font-weight: 600;
  letter-spacing: -0.065em;
  line-height: 0.9;
  text-wrap: balance;
  color: var(--ink);
}

.slogan__side {
  max-width: 25rem;
  padding-bottom: 0.4rem;
}

.slogan__lede {
  font-size: clamp(1rem, 0.94rem + 0.25vw, 1.12rem);
  line-height: 1.65;
  color: var(--ink-soft);
}

.slogan__scroll {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  margin-top: 1.5rem;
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

@media (max-width: 900px) {
  .slogan__grid {
    grid-template-columns: minmax(0, 1fr);
    row-gap: 2rem;
  }

  .slogan__title {
    max-width: 11ch;
  }

  .slogan__side {
    max-width: 32rem;
  }
}

@media (max-width: 640px) {
  .slogan__foot {
    flex-direction: column;
    gap: 0.4rem;
  }
}
</style>
