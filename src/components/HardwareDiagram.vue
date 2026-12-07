<script setup lang="ts">
/**
 * The rig, drawn as three linked panels: capture → record → calibrate.
 *
 * Drawn in markup rather than shipped as an image so the labels stay in the
 * reader's language, and so the chain stacks into a column on a phone instead
 * of shrinking into an unreadable strip.
 */
import { HARDWARE_PAGE } from '@/content'
import { useI18n } from '@/composables/useI18n'

const { t } = useI18n()
const diagram = HARDWARE_PAGE.diagram
</script>

<template>
  <div class="diagram">
    <div class="diagram__chain">
      <section class="diagram__panel">
        <p class="diagram__title">
          <span class="diagram__num">{{ diagram.panels[0].num }}</span>
          {{ t(diagram.panels[0].title) }}
        </p>

        <div class="diagram__art">
          <div class="dev" aria-hidden="true">
            <span class="dev__lens"><span /></span>
            <span class="dev__chip" />
            <span class="dev__lens"><span /></span>
          </div>
        </div>

        <p class="diagram__value">{{ t(diagram.panels[0].value) }}</p>
        <p class="diagram__note">{{ t(diagram.panels[0].note) }}</p>
      </section>

      <div class="diagram__arrow">
        <span class="diagram__arrow-label">{{ t(diagram.arrows[0]) }}</span>
        <span class="diagram__arrow-line" aria-hidden="true" />
      </div>

      <section class="diagram__panel">
        <p class="diagram__title">
          <span class="diagram__num">{{ diagram.panels[1].num }}</span>
          {{ t(diagram.panels[1].title) }}
        </p>

        <div class="diagram__art">
          <div class="phone" aria-hidden="true">
            <span class="phone__view" />
            <span class="phone__view" />
            <span class="phone__row" />
            <span class="phone__row phone__row--short" />
          </div>
        </div>

        <p class="diagram__value">{{ t(diagram.panels[1].value) }}</p>
        <p class="diagram__note">{{ t(diagram.panels[1].note) }}</p>
      </section>

      <div class="diagram__arrow">
        <span class="diagram__arrow-label">{{ t(diagram.arrows[1]) }}</span>
        <span class="diagram__arrow-line" aria-hidden="true" />
      </div>

      <section class="diagram__panel">
        <p class="diagram__title">
          <span class="diagram__num">{{ diagram.panels[2].num }}</span>
          {{ t(diagram.panels[2].title) }}
        </p>

        <div class="diagram__art">
          <div class="cal" aria-hidden="true">
            <span class="cal__bar">Camera</span>
            <span class="cal__bar">IMU</span>
            <span class="cal__bar">Camera–IMU</span>
          </div>
        </div>

        <p class="diagram__value">{{ t(diagram.panels[2].value) }}</p>
        <p class="diagram__note">{{ t(diagram.panels[2].note) }}</p>
      </section>
    </div>
  </div>
</template>

<style scoped>
.diagram {
  width: 100%;
}

.diagram__chain {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr) auto minmax(0, 1fr);
  align-items: stretch;
}

.diagram__panel {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  min-width: 0;
}

.diagram__title {
  display: flex;
  align-items: baseline;
  gap: 0.45rem;
  font-family: var(--ff-mono);
  font-size: 0.6rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--ink-soft);
}

.diagram__num {
  color: var(--ink-mute);
}

.diagram__art {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 122px;
  margin-block: 0.55rem 0.2rem;
}

.diagram__value {
  font-size: 0.95rem;
  color: var(--ink);
  letter-spacing: -0.01em;
  font-variant-numeric: tabular-nums;
}

.diagram__note {
  font-family: var(--ff-mono);
  font-size: 0.56rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--ink-mute);
}

/* ---- the capture unit ---- */
.dev {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: min(100%, 208px);
  height: 76px;
  padding-inline: 20px;
  border: 1px solid var(--line-strong);
  border-radius: 14px;
  background: var(--paper);
}

.dev__lens {
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border: 1px solid var(--ink-soft);
  border-radius: 50%;
  background: var(--surface-2);
}

.dev__lens span {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--c-teal);
}

.dev__chip {
  width: 14px;
  height: 14px;
  border: 1px solid var(--line-strong);
  border-radius: 2px;
  background: var(--surface-2);
}

/* ---- the phone ---- */
.phone {
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-content: start;
  gap: 4px;
  width: 84px;
  height: 122px;
  padding: 8px;
  border: 1px solid var(--line-strong);
  border-radius: 12px;
  background: var(--paper);
}

.phone__view {
  height: 30px;
  border: 1px solid var(--line);
  border-radius: 3px;
  background: var(--surface-2);
}

.phone__row {
  grid-column: 1 / -1;
  height: 4px;
  border-radius: 2px;
  background: color-mix(in srgb, var(--ink-mute) 22%, transparent);
}

.phone__row--short {
  width: 60%;
}

/* ---- the calibration flows ---- */
.cal {
  display: grid;
  gap: 6px;
  width: min(100%, 196px);
}

.cal__bar {
  padding: 7px 9px;
  border: 1px solid var(--line-strong);
  border-radius: 4px;
  background: var(--paper);
  font-family: var(--ff-mono);
  font-size: 0.56rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--ink-soft);
}

/* ---- the links between panels ---- */
.diagram__arrow {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  width: clamp(72px, 8vw, 104px);
  padding-inline: 0.6rem;
}

.diagram__arrow-label {
  max-width: 100%;
  font-family: var(--ff-mono);
  font-size: 0.54rem;
  line-height: 1.35;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  text-align: center;
  color: var(--ink-mute);
}

.diagram__arrow-line {
  --arrow: color-mix(in srgb, var(--ink-mute) 45%, transparent);
  position: relative;
  width: 100%;
  height: 1px;
  background: var(--arrow);
}

.diagram__arrow-line::after {
  content: '';
  position: absolute;
  top: 50%;
  right: -1px;
  width: 5px;
  height: 5px;
  border-top: 1px solid var(--arrow);
  border-right: 1px solid var(--arrow);
  transform: translateY(-50%) rotate(45deg);
}

@media (max-width: 760px) {
  .diagram__chain {
    grid-template-columns: minmax(0, 1fr);
  }

  .diagram__arrow {
    flex-direction: row;
    justify-content: center;
    gap: 0.75rem;
    width: auto;
    padding: 0.9rem 0;
  }

  .diagram__arrow-line {
    width: 1px;
    height: 30px;
  }

  .diagram__arrow-line::after {
    top: auto;
    bottom: -1px;
    right: 50%;
    transform: translateX(50%) rotate(135deg);
  }

  .diagram__art {
    min-height: 0;
  }

  .dev {
    height: 64px;
  }

  .phone {
    height: 104px;
  }
}
</style>
