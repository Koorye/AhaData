<script setup lang="ts">
import { PARTNERS } from '@/content'
import SectionHead from '@/components/SectionHead.vue'
import { useI18n } from '@/composables/useI18n'

const { t } = useI18n()
</script>

<template>
  <section id="partners" class="section">
    <div class="shell">
      <SectionHead
        :num="PARTNERS.num"
        :kicker="PARTNERS.kicker"
        :title="PARTNERS.title"
        :aside="PARTNERS.lede"
      />

      <div class="partners">
        <section
          v-for="group in PARTNERS.groups"
          :key="group.id"
          class="partners__group"
        >
          <header class="partners__head">
            <h3 class="partners__label">{{ t(group.label) }}</h3>
            <span class="partners__count">{{ group.items.length }}</span>
          </header>

          <ul class="partner-grid">
            <li v-for="item in group.items" :key="item.name" class="partner">
              <span class="partner__logo" aria-hidden="true">
                <img v-if="item.logo" :src="item.logo" alt="" />
                <span v-else class="partner__mark">{{ item.mark }}</span>
              </span>
              <span class="partner__name">{{ item.name }}</span>
            </li>
          </ul>
        </section>
      </div>

      <div class="partners__foot">
        <span>{{ t(PARTNERS.host) }}</span>
        <span>{{ t(PARTNERS.source) }}</span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.partners {
  border-top: 1px solid var(--line-strong);
}

.partners__group {
  padding: 0.6rem 0 0.7rem;
  border-bottom: 1px solid var(--line);
}

.partners__head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 0.25rem;
}

.partners__label {
  margin: 0;
  font-family: var(--ff-mono);
  font-size: 0.56rem;
  font-weight: 400;
  letter-spacing: 0.13em;
  line-height: 1.6;
  text-transform: uppercase;
  color: var(--c-blue);
}

.partners__count {
  font-family: var(--ff-mono);
  font-size: 0.48rem;
  color: var(--ink-mute);
}

.partner-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  column-gap: 1rem;
}

.partner {
  display: flex;
  align-items: center;
  gap: 0.55rem;
  min-height: 3rem;
  padding: 0.28rem 0;
  border-top: 1px solid var(--line);
}

.partner__logo {
  display: flex;
  flex: 0 0 52px;
  align-items: center;
  justify-content: center;
  width: 52px;
  height: 24px;
}

.partner__logo img {
  display: block;
  max-width: 52px;
  max-height: 22px;
  width: auto;
  height: auto;
  object-fit: contain;
  opacity: 0.66;
  transition: opacity var(--dur-2) var(--ease);
}

.partner__mark {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 22px;
  border: 1px solid var(--line-strong);
  border-radius: 3px;
  font-family: var(--ff-mono);
  font-size: 0.4rem;
  letter-spacing: 0.03em;
  color: var(--ink-soft);
}

.partner:hover .partner__logo img {
  opacity: 0.9;
}

.partner__name {
  min-width: 0;
  margin-top: 0;
  font-size: 0.58rem;
  line-height: 1.3;
  color: var(--ink-soft);
}

:global(html[data-theme='dark'] .partner__logo) {
  border-radius: 3px;
  background: var(--logo-plate);
}

.partners__foot {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0.5rem 2rem;
  padding-top: 0.9rem;
  font-family: var(--ff-mono);
  font-size: 0.54rem;
  line-height: 1.6;
  color: var(--ink-mute);
}

.partners__foot span:last-child {
  max-width: 34rem;
  text-align: right;
}

@media (max-width: 760px) {
  .partner-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .partner {
    min-height: 3.2rem;
  }

  .partners__foot {
    flex-direction: column;
  }

  .partners__foot span:last-child {
    max-width: none;
    text-align: left;
  }
}

@media (max-width: 460px) {
  .partner-grid {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
