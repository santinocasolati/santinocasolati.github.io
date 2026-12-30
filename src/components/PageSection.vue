<script setup>
defineProps({
  id: { type: String, required: true },
  title: { type: String, required: true },
  panel: { type: Boolean, default: false },
})
</script>

<template>
  <section :id="id" :aria-labelledby="`${id}-title`" class="shell py-10 md:py-14">
    <h2 v-reveal="'title'" :id="`${id}-title`" class="font-display halo mb-8 w-fit text-3xl md:mb-10 md:text-4xl">{{ title }}</h2>
    <div v-if="panel" v-reveal="'panel'" class="rounded-2xl border border-line bg-surface p-6 md:p-10"><slot /></div>
    <slot v-else />
  </section>
</template>
