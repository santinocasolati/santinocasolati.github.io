<script setup>
import { t } from '../i18n'

defineProps({ jobs: { type: Array, required: true } })
</script>

<template>
  <ol>
    <li
      v-for="job in jobs"
      :key="job.company"
      v-reveal
      class="grid gap-x-10 gap-y-4 border-t border-line py-8 first:border-t-0 first:pt-0 last:pb-0 md:grid-cols-[16rem_1fr]"
    >
      <div>
        <h3 class="text-xl font-bold">{{ job.company }}</h3>
        <p class="mt-1 text-muted">{{ t(job.dates) }}</p>
        <p class="text-muted">{{ t(job.place) }}</p>
      </div>
      <div>
        <p class="text-lg font-semibold">{{ t(job.role) }}</p>
        <ul class="mt-3 max-w-[68ch] list-disc space-y-2 pl-5 leading-relaxed marker:text-accent-ink">
          <li v-for="(point, i) in job.points" :key="i">{{ t(point) }}</li>
        </ul>
      </div>
    </li>
  </ol>
</template>
