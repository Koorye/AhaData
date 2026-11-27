<script setup lang="ts">
import { PEOPLE } from '@/content'
import { useI18n } from '@/composables/useI18n'
import SectionHead from '@/components/SectionHead.vue'

const { t } = useI18n()
</script>

<template>
  <section id="member" class="section">
    <div class="shell">
      <SectionHead :num="PEOPLE.num" :kicker="PEOPLE.kicker" :title="PEOPLE.title" :aside="PEOPLE.lede" />

      <div class="members">
        <article
          v-for="(person, index) in PEOPLE.members"
          :key="person.name"
          v-reveal
          class="member"
        >
          <div class="member__head">
            <span class="member__index">{{ String(index + 1).padStart(2, '0') }}</span>
            <h3 class="member__name">
            <a
              v-if="person.home"
              :href="person.home"
              target="_blank"
              rel="noopener noreferrer"
            >{{ person.name }} <span class="member__arrow" aria-hidden="true">↗</span></a>
            <template v-else>{{ person.name }}</template>
            </h3>
          </div>
          <p class="member__role">{{ t(person.role) }}</p>
          <p class="member__bio">{{ t(person.bio) }}</p>
          <div class="member__links">
            <a v-if="person.email" :href="`mailto:${person.email}`">{{ person.email }}</a>
            <a
              v-if="person.home"
              :href="person.home"
              target="_blank"
              rel="noopener noreferrer"
            >{{ t(PEOPLE.homeLabel) }} <span aria-hidden="true">↗</span></a>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.members {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  border-top: 1px solid var(--line-strong);
}

.member {
  min-width: 0;
  padding: 1.35rem 2.4rem 1.5rem 0;
}

.member + .member {
  padding-right: 0;
  padding-left: 2.4rem;
  border-left: 1px solid var(--line);
}

.member__head {
  display: flex;
  align-items: baseline;
  gap: 0.8rem;
}

.member__index {
  flex: none;
  font-family: var(--ff-mono);
  font-size: 0.48rem;
  letter-spacing: 0.08em;
  color: var(--ink-mute);
}

.member__name {
  margin: 0;
  font-size: 1.3rem;
  letter-spacing: -0.02em;
  line-height: 1.15;
}

.member__name a {
  padding-bottom: 1px;
  border-bottom: 1px solid transparent;
  transition: border-color var(--dur-1) var(--ease);
}

.member__name a:hover {
  border-bottom-color: var(--ink);
}

.member__arrow {
  font-size: 0.8em;
  color: var(--ink-mute);
}

.member__role {
  margin-top: 0.4rem;
  font-family: var(--ff-mono);
  font-size: 0.53rem;
  letter-spacing: 0.1em;
  line-height: 1.5;
  text-transform: uppercase;
  color: var(--c-blue);
}

.member__bio {
  margin-top: 0.8rem;
  max-width: 26rem;
  font-size: 0.84rem;
  line-height: 1.6;
  color: var(--ink-soft);
}

.member__links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem 1.1rem;
  margin-top: 1.15rem;
  padding-top: 0;
  font-size: 0.8rem;
  color: var(--ink-soft);
}

.member__links a {
  border-bottom: 1px solid transparent;
  transition: color var(--dur-1) var(--ease), border-color var(--dur-1) var(--ease);
}

.member__links a:hover {
  color: var(--ink);
  border-bottom-color: var(--line-strong);
}

@media (max-width: 900px) {
  .members {
    grid-template-columns: minmax(0, 1fr);
  }

  .member {
    padding: 1.2rem 0 1.3rem;
  }

  .member + .member {
    padding-left: 0;
    border-left: 0;
    border-top: 1px solid var(--line);
  }
}
</style>
