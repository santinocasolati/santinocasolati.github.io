<script setup>
import { onMounted } from 'vue'
import demos from '../../demos.json'
import { t } from '../i18n'
import { links, ui } from '../content/shared'
import { certifications, contact, education, experience, hero, projects, skills, work } from '../content/dev'
import SiteHeader from '../components/SiteHeader.vue'
import PageSection from '../components/PageSection.vue'
import ProjectCard from '../components/ProjectCard.vue'
import ExperienceList from '../components/ExperienceList.vue'
import SkillList from '../components/SkillList.vue'
import EducationBlock from '../components/EducationBlock.vue'
import ContactFooter from '../components/ContactFooter.vue'

const sections = [
  { id: 'work', label: ui.nav.work },
  { id: 'projects', label: ui.nav.projects },
  { id: 'experience', label: ui.nav.experience },
  { id: 'skills', label: ui.nav.skills },
  { id: 'contact', label: ui.nav.contact },
]

// The free servers sleep, and take about a minute to wake up.
onMounted(() => {
  for (const { api } of demos) if (api) fetch(`${api}/api/health`, { mode: 'no-cors' }).catch(() => {})
})
</script>

<template>
  <SiteHeader :role="hero.role" :sections="sections" />
  <main id="main" class="isolate">
    <div class="shell pt-12 pb-4 md:pt-16">
      <div class="grid items-end gap-x-14 gap-y-7 lg:grid-cols-[1.25fr_1fr]">
        <h1 v-reveal="'title'" class="font-display halo text-[clamp(2.5rem,5.4vw,4.1rem)] leading-[1.02]">{{ t(hero.title) }}</h1>
        <div v-reveal class="halo">
          <p class="max-w-[58ch] text-lg leading-relaxed">{{ t(hero.intro) }}</p>
          <div class="mt-6 flex flex-wrap gap-3">
            <a :href="`mailto:${links.email}`" class="btn btn-primary">{{ t(ui.writeMe) }}</a>
            <a :href="links.linkedin" target="_blank" rel="noopener" class="btn btn-quiet bg-surface">LinkedIn</a>
          </div>
        </div>
      </div>
    </div>

    <PageSection id="work" panel :title="t(ui.nav.work)">
      <article
        v-for="item in work"
        :key="item.place"
        v-reveal
        class="grid gap-x-10 gap-y-5 border-t border-line py-9 first:border-t-0 first:pt-0 last:pb-0 md:grid-cols-[16rem_1fr]"
      >
        <p>
          <span class="font-display block text-5xl leading-none text-accent-ink">{{ t(item.figure) }}</span>
          <span class="mt-2 block max-w-[22ch] text-muted">{{ t(item.unit) }}</span>
        </p>
        <div>
          <h3 class="text-2xl leading-tight font-bold">{{ t(item.title) }}</h3>
          <p class="mt-1 font-medium text-muted">{{ item.place }}</p>
          <p class="mt-4 max-w-[68ch] leading-relaxed">{{ t(item.text) }}</p>
          <p class="mt-4 text-muted">{{ item.stack.join(', ') }}</p>
          <a v-if="item.link" :href="item.link.href" target="_blank" rel="noopener" class="link mt-2 inline-block py-2.5">{{ t(item.link.label) }}</a>
        </div>
      </article>
    </PageSection>

    <PageSection id="projects" :title="t(ui.nav.projects)">
      <ul class="grid gap-6 lg:grid-cols-3">
        <li v-for="(project, i) in projects" :key="i" v-reveal="'card'"><ProjectCard :project="project" /></li>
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
    :profiles="[{ label: 'LinkedIn', href: links.linkedin }]"
    :other="{ to: '/game', label: contact.otherProfile }"
  />
</template>
