<script setup>
import { t } from '../i18n'

defineProps({ groups: { type: Array, required: true } })
</script>

<template>
  <dl class="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
    <div v-for="(group, i) in groups" :key="i" v-reveal>
      <dt class="font-bold">{{ t(group.name) }}</dt>
      <dd class="mt-1.5 leading-relaxed text-muted">{{ group.items.map(t).join(', ') }}</dd>
    </div>
  </dl>
</template>
