<script setup>
import '@fontsource/bowlby-one'
import { t } from '../i18n'
import { links, ui } from '../content/shared'
import { certifications, contact, education, experience, featured, games, hero, projects, skills } from '../content/game'
import SiteHeader from '../components/SiteHeader.vue'
import PageSection from '../components/PageSection.vue'
import GameCard from '../components/GameCard.vue'
import ExperienceList from '../components/ExperienceList.vue'
import SkillList from '../components/SkillList.vue'
import EducationBlock from '../components/EducationBlock.vue'
import ContactFooter from '../components/ContactFooter.vue'

const sections = [
  { id: 'games', label: ui.nav.games },
  { id: 'projects', label: ui.nav.projects },
  { id: 'experience', label: ui.nav.experience },
  { id: 'skills', label: ui.nav.skills },
  { id: 'contact', label: ui.nav.contact },
]
</script>

<template>
  <SiteHeader :role="hero.role" :sections="sections" />
  <main id="main" class="isolate">
    <div class="shell pt-12 pb-4 md:pt-16">
      <div class="grid items-end gap-x-14 gap-y-7 lg:grid-cols-[1.25fr_1fr]">
        <h1 class="font-display halo text-[clamp(2.1rem,5vw,3.75rem)] leading-[1.08]">
          <template v-for="(word, i) in t(hero.title).split(' ')" :key="i"
            ><span v-reveal="'word'" class="inline-block">{{ word }}</span
            >{{ ' ' }}</template
          >
        </h1>
        <div v-reveal class="halo">
          <p class="max-w-[58ch] text-lg leading-relaxed">{{ t(hero.intro) }}</p>
          <div class="mt-6 flex flex-wrap gap-3">
            <a :href="links.itch" target="_blank" rel="noopener" class="btn btn-primary">itch.io</a>
            <a :href="`mailto:${links.email}`" class="btn btn-quiet bg-surface">{{ t(ui.writeMe) }}</a>
          </div>
        </div>
      </div>
    </div>

    <PageSection id="games" :title="t(ui.nav.games)">
      <article class="grid items-center gap-x-12 gap-y-6 lg:grid-cols-[1.45fr_1fr]">
        <img
          v-reveal="'card'"
          :src="featured.image"
          :alt="t(featured.alt)"
          width="1600"
          height="900"
          loading="lazy"
          class="w-full rounded-xl"
        />
        <div v-reveal class="halo">
          <h3 class="font-display text-3xl">{{ featured.title }}</h3>
          <p class="mt-2 text-muted">{{ featured.engine }}, {{ t(featured.status).toLowerCase() }}</p>
          <p class="mt-4 max-w-[60ch] leading-relaxed">{{ t(featured.text) }}</p>
          <div class="mt-6 flex flex-wrap gap-3">
            <a
              v-for="(item, i) in featured.links"
              :key="item.href"
              :href="item.href"
              target="_blank"
              rel="noopener"
              class="btn"
              :class="i === 0 ? 'btn-primary' : 'btn-quiet'"
              >{{ t(item.label) }}</a
            >
          </div>
        </div>
      </article>

      <ul class="mt-12 grid gap-6 lg:grid-cols-2">
        <li v-for="(game, i) in games" :key="i" v-reveal="'card'"><GameCard :game="game" /></li>
      </ul>
    </PageSection>

    <PageSection id="projects" :title="t(ui.nav.projects)">
      <ul class="grid gap-6 xl:grid-cols-4">
        <li
          v-for="(project, i) in projects"
          :key="project.title"
          v-reveal="i === 0 ? 'panel' : 'card'"
          :class="{ 'xl:col-span-4': i === 0 }"
        >
          <GameCard :game="project" :wide="i === 0" :stacked="i > 0" />
        </li>
      </ul>
    </PageSection>

    <PageSection id="experience" panel :title="t(ui.nav.experience)">
      <ExperienceList :jobs="experience" />
    </PageSection>

    <PageSection id="skills" panel :title="t(ui.nav.skills)">
      <SkillList :groups="skills" />
    </PageSection>

    <PageSection id="education" panel :title="t(ui.education)">
      <EducationBlock :education="education" :certifications="certifications" />
    </PageSection>
  </main>
  <ContactFooter
    :title="t(contact.title)"
    :profiles="[
      { label: 'itch.io', href: links.itch },
      { label: 'LinkedIn', href: links.linkedin },
    ]"
    :other="{ to: '/dev', label: contact.otherProfile }"
  />
</template>
