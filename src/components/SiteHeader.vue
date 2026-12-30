<script setup>
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import { t } from '../i18n'
import { ui } from '../content/shared'
import HomeIcon from './HomeIcon.vue'
import LangToggle from './LangToggle.vue'
import ThemeToggle from './ThemeToggle.vue'

defineProps({
  role: { type: String, required: true },
  sections: { type: Array, required: true }, // [{ id, label }]
})

const route = useRoute()
const home = computed(() => ({ path: '/', query: route.query }))
const open = ref(false)
const menuButton = ref(null)

function dismiss() {
  open.value = false
  menuButton.value.focus()
}
</script>

<template>
  <a
    href="#main"
    class="btn btn-primary fixed top-3 left-3 z-20 -translate-y-20 focus:translate-y-0"
    >{{ t(ui.skipToContent) }}</a
  >
  <header v-reveal="'header'" class="sticky top-0 z-10 border-b border-line bg-ground" @keydown.esc="open && dismiss()">
    <div class="shell flex h-16 items-center justify-between gap-3">
      <RouterLink :to="home" :title="t(ui.goHome)" class="group flex items-center gap-3 leading-tight whitespace-nowrap">
        <span
          class="hidden size-10 place-items-center rounded-lg border border-line text-muted transition-colors group-hover:border-ink group-hover:text-ink min-[430px]:grid"
        >
          <HomeIcon />
        </span>
        <span>
          <span class="block font-bold">Santino Casolati</span>
          <span class="block text-sm text-muted">{{ role }}</span>
          <span class="sr-only">{{ t(ui.goHome) }}</span>
        </span>
      </RouterLink>
      <div class="flex items-center gap-1 lg:gap-8">
        <nav :aria-label="t(ui.sections)" class="hidden gap-6 lg:flex">
          <RouterLink
            v-for="section in sections"
            :key="section.id"
            :to="{ query: route.query, hash: `#${section.id}` }"
            class="py-2.5 text-[0.95rem] font-medium text-muted transition-colors hover:text-ink"
            >{{ t(section.label) }}</RouterLink
          >
        </nav>
        <LangToggle />
        <ThemeToggle class="hidden min-[370px]:grid lg:-ml-5" />
        <button
          ref="menuButton"
          type="button"
          class="-mr-2.5 grid size-11 cursor-pointer place-items-center lg:hidden"
          :aria-label="t(ui.sections)"
          :aria-expanded="open"
          aria-controls="mobile-menu"
          @click="open = !open"
        >
          <svg viewBox="0 0 24 24" class="size-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
            <path :d="open ? 'M6 6l12 12M18 6L6 18' : 'M4 7h16M4 12h16M4 17h16'" />
          </svg>
        </button>
      </div>
    </div>
    <nav
      v-show="open"
      id="mobile-menu"
      :aria-label="t(ui.sections)"
      class="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-y border-line bg-ground lg:hidden"
    >
      <ul class="shell divide-y divide-line py-2">
        <li>
          <RouterLink :to="home" class="flex items-center gap-3 py-3.5 text-lg font-semibold"><HomeIcon />{{ t(ui.home) }}</RouterLink>
        </li>
        <li v-for="section in sections" :key="section.id">
          <RouterLink
            :to="{ query: route.query, hash: `#${section.id}` }"
            class="block py-3.5 text-lg font-semibold"
            @click="open = false"
            >{{ t(section.label) }}</RouterLink
          >
        </li>
        <li class="min-[370px]:hidden">
          <ThemeToggle labeled class="w-full py-3.5 text-lg font-semibold" />
        </li>
      </ul>
    </nav>
  </header>
</template>
