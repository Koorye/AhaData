<script setup lang="ts">
import { BELIEF, HERO } from '@/content'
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

      <div v-reveal class="belief__body">
        <p class="belief__statement">{{ t(BELIEF.body) }}</p>

        <div class="belief__bridge" aria-label="Human intent to robot action through one protocol">
          <span class="belief__side belief__side--human">
            <span class="belief__index">01</span>
            <span>{{ t(HERO.intent) }}</span>
          </span>
          <span class="belief__rail" aria-hidden="true" />
          <span class="belief__core">
            <span class="belief__diamond" aria-hidden="true" />
            <span>{{ t(HERO.protocol) }}</span>
          </span>
          <span class="belief__rail" aria-hidden="true" />
          <span class="belief__side belief__side--robot">
            <span>{{ t(HERO.action) }}</span>
            <span class="belief__index">02</span>
          </span>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.belief__body {
  padding-top: clamp(1.5rem, 3vw, 2.2rem);
  border-top: 1px solid var(--line);
}

.belief__statement {
  max-width: 58rem;
  font-family: var(--ff-display);
  font-size: clamp(1.3rem, 1.08rem + 0.9vw, 1.75rem);
  font-weight: 400;
  letter-spacing: -0.025em;
  line-height: 1.5;
  color: var(--ink);
}

.belief__bridge {
  display: flex;
  align-items: center;
  gap: clamp(0.65rem, 1.5vw, 1.1rem);
  margin-top: clamp(2.4rem, 5vw, 4rem);
}

.belief__side {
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

.belief__side--human {
  color: var(--c-blue);
}

.belief__side--robot {
  color: var(--c-teal);
}

.belief__index {
  font-size: 0.44rem;
  color: var(--ink-mute);
}

.belief__rail {
  position: relative;
  flex: 1;
  min-width: 10px;
  height: 1px;
  opacity: 0.65;
}

.belief__side--human + .belief__rail {
  background: linear-gradient(90deg, var(--c-blue), var(--line));
}

.belief__core + .belief__rail {
  background: linear-gradient(90deg, var(--line), var(--c-teal));
}

.belief__rail::after {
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

.belief__core {
  display: flex;
  flex: none;
  align-items: center;
  gap: 0.55rem;
  font-family: var(--ff-display);
  font-size: clamp(0.95rem, 0.85rem + 0.35vw, 1.1rem);
  font-weight: 500;
  letter-spacing: -0.02em;
  color: var(--ink);
  white-space: nowrap;
}

.belief__diamond {
  width: 5px;
  height: 5px;
  border: 1px solid var(--ink-mute);
  transform: rotate(45deg);
}

@media (max-width: 760px) {
  .belief__bridge {
    gap: 0.5rem;
  }

  .belief__side {
    gap: 0.3rem;
    font-size: 0.46rem;
    letter-spacing: 0.06em;
  }

  .belief__index {
    font-size: 0.4rem;
  }

  .belief__core {
    gap: 0.35rem;
    font-size: 0.68rem;
    letter-spacing: -0.01em;
  }

  .belief__diamond {
    width: 4px;
    height: 4px;
  }

  .belief__rail {
    min-width: 5px;
  }
}

@media (max-width: 370px) {
  .belief__rail {
    display: none;
  }

  .belief__bridge {
    justify-content: space-between;
  }
}
</style>
