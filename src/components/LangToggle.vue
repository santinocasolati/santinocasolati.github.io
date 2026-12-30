<script setup>
import { useRoute, useRouter } from 'vue-router'
import { LANGS, lang, setLang, t } from '../i18n'
import { ui } from '../content/shared'

const route = useRoute()
const router = useRouter()

function choose(value) {
  setLang(value)
  router.replace({ query: { ...route.query, lang: value }, hash: route.hash })
}
</script>

<template>
  <div role="group" :aria-label="t(ui.chooseLanguage)" class="flex rounded-lg border border-line p-0.5">
    <button
      v-for="code in LANGS"
      :key="code"
      type="button"
      :lang="code"
      :aria-label="code === 'es' ? 'Español' : 'English'"
      :aria-pressed="lang === code"
      class="h-10 min-w-9 sm:min-w-11 cursor-pointer rounded-md text-sm font-semibold transition-colors"
      :class="lang === code ? 'bg-ink text-ground' : 'text-muted hover:text-ink'"
      @click="choose(code)"
    >
      {{ code.toUpperCase() }}
    </button>
  </div>
</template>
