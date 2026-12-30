<script setup>
import { t } from '../i18n'

defineProps({
  game: { type: Object, required: true },
  stacked: { type: Boolean, default: false },
  wide: { type: Boolean, default: false },
})
</script>

<template>
  <component
    :is="game.href ? 'a' : 'div'"
    :href="game.href"
    :target="game.href && '_blank'"
    :rel="game.href && 'noopener'"
    class="group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-surface md:flex-row"
    :class="{ 'xl:flex-col': stacked }"
  >
    <div
      class="relative aspect-[16/10] w-full shrink-0 overflow-hidden md:aspect-auto"
      :class="[
        wide ? 'md:min-h-80 md:w-1/2' : 'md:min-h-56 md:w-2/5',
        { 'xl:aspect-[16/10] xl:min-h-0 xl:w-full': stacked },
      ]"
    >
      <img
        v-if="game.image"
        :src="game.image"
        :alt="t(game.alt)"
        loading="lazy"
        class="absolute inset-0 size-full object-cover transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transform-none"
      />
      <div v-else aria-hidden="true" class="font-display grid size-full place-items-center bg-accent p-5 text-center text-xl text-on-accent">
        {{ t(game.title) }}
      </div>
    </div>
    <div class="flex flex-1 flex-col justify-center p-5 md:p-6" :class="{ 'lg:p-10': wide, 'xl:justify-start xl:p-5': stacked }">
      <h3
        :class="[wide ? 'font-display text-3xl' : 'text-xl font-bold', { 'transition-colors group-hover:text-accent-ink': game.href }]"
      >
        {{ t(game.title) }}
      </h3>
      <p class="mt-1 text-muted">{{ t(game.info) }}</p>
      <p v-if="game.text" class="mt-3 leading-relaxed">{{ t(game.text) }}</p>
      <p v-if="game.link" class="mt-3 font-semibold text-accent-ink">{{ t(game.link) }}</p>
    </div>
  </component>
</template>
