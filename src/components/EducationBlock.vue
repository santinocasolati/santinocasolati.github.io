<script setup>
import { t } from '../i18n'
import { spokenLanguages, ui } from '../content/shared'

defineProps({
  education: { type: Array, required: true },
  certifications: { type: Array, default: () => [] },
})
</script>

<template>
  <div class="grid gap-12 md:grid-cols-2">
    <ul class="space-y-5">
      <li v-for="(item, i) in education" :key="i" v-reveal>
        <p class="font-bold">{{ t(item.title) }}</p>
        <p class="text-muted">{{ item.place }}, {{ t(item.dates) }}</p>
      </li>
    </ul>
    <div class="space-y-8">
      <div v-if="certifications.length" v-reveal>
        <h3 class="mb-3 font-bold">{{ t(ui.certifications) }}</h3>
        <ul class="space-y-2">
          <li v-for="item in certifications" :key="item.title">
            {{ item.title }} <span v-if="item.place" class="text-muted">({{ item.place }})</span>
          </li>
        </ul>
      </div>
      <div v-reveal>
        <h3 class="mb-3 font-bold">{{ t(ui.languages) }}</h3>
        <p>{{ t(spokenLanguages) }}</p>
      </div>
    </div>
  </div>
</template>
