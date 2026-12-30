<script setup>
import { t } from '../i18n'

defineProps({ project: { type: Object, required: true } })
</script>

<template>
  <article class="flex h-full flex-col overflow-hidden md:flex-row lg:flex-col rounded-xl border border-line bg-surface">
    <img
      v-if="project.image"
      :src="project.image"
      :alt="t(project.alt)"
      loading="lazy"
      class="aspect-[16/10] w-full md:w-2/5 lg:w-full object-cover"
    />
    <div v-else class="aspect-[16/10] w-full md:w-2/5 lg:w-full bg-accent/10"></div>
    <div class="flex flex-1 flex-col p-6">
      <h3 class="text-xl font-bold">{{ t(project.title) }}</h3>
      <p class="mt-2 leading-relaxed">{{ t(project.text) }}</p>
      <p v-if="project.stack?.length" class="mt-3 text-muted">{{ project.stack.join(', ') }}</p>
      <p v-if="project.links?.length" class="mt-auto flex flex-wrap gap-x-5 pt-4">
        <a v-for="item in project.links" :key="item.href" :href="item.href" target="_blank" rel="noopener" class="link py-2.5">{{ t(item.label) }}</a>
      </p>
      <p v-if="project.note" class="mt-auto pt-6.5 pb-2.5 text-muted">{{ t(project.note) }}</p>
    </div>
  </article>
</template>
