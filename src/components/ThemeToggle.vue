<script setup>
import { computed } from 'vue'
import { t } from '../i18n'
import { theme, toggleTheme } from '../theme'
import { ui } from '../content/shared'
import ThemeIcon from './ThemeIcon.vue'

defineProps({ labeled: { type: Boolean, default: false } })

const label = computed(() => t(theme.value === 'dark' ? ui.toLight : ui.toDark))
</script>

<template>
  <button v-if="labeled" type="button" class="flex cursor-pointer items-center gap-3" @click="toggleTheme">
    <ThemeIcon />{{ label }}
  </button>
  <button
    v-else
    type="button"
    class="size-10 cursor-pointer place-items-center rounded-lg text-muted transition-colors hover:text-ink"
    :aria-label="label"
    :title="label"
    @click="toggleTheme"
  >
    <ThemeIcon />
  </button>
</template>
