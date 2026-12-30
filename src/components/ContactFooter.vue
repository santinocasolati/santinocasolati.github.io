<script setup>
import { lang, t } from '../i18n'
import { links } from '../content/shared'

defineProps({
  title: { type: String, required: true },
  profiles: { type: Array, required: true }, // [{ label, href }]
  other: { type: Object, required: true }, // { to, label }
})
</script>

<template>
  <footer id="contact" class="border-t border-line bg-surface">
    <div class="shell py-16 md:py-24">
      <h2 v-reveal="'title'" class="font-display max-w-[18ch] text-4xl md:text-5xl">{{ title }}</h2>
      <a v-reveal :href="`mailto:${links.email}`" class="link mt-4 inline-block py-2 text-xl break-all md:text-2xl">{{
        links.email
      }}</a>
      <div v-reveal class="mt-14 flex flex-wrap items-center justify-between gap-x-10 gap-y-4">
        <ul class="flex flex-wrap gap-x-7 gap-y-2">
          <li v-for="profile in profiles" :key="profile.href">
            <a :href="profile.href" target="_blank" rel="noopener" class="inline-block py-2.5 font-semibold hover:text-accent-ink">{{ profile.label }}</a>
          </li>
        </ul>
        <RouterLink :to="{ path: other.to, query: { lang } }" class="inline-block py-2.5 text-muted underline underline-offset-4 hover:text-ink">{{
          t(other.label)
        }}</RouterLink>
      </div>
    </div>
  </footer>
</template>
