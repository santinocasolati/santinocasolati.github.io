<script setup>
import { useRoute } from 'vue-router'
import { t } from '../i18n'

defineProps({
  profile: { type: String, required: true }, // 'dev' | 'game'
  name: { type: String, required: true },
  content: { type: Object, required: true }, // { role, text, enter }
})

const route = useRoute()
</script>

<template>
  <RouterLink
    :to="{ path: `/${profile}`, query: route.query }"
    :data-profile="profile"
    data-background
    class="half"
    :class="`side-${profile}`"
  >
    <span class="half-body">
      <span v-reveal aria-hidden="true" class="half-name font-display">{{ name }}</span>
      <span v-reveal class="half-about halo">
        <span class="font-display block text-2xl md:text-3xl">{{ content.role }}</span>
        <span class="half-text mt-2 block text-lg leading-snug">{{ t(content.text) }}</span>
        <span class="half-enter btn btn-primary mt-5">{{ t(content.enter) }}</span>
      </span>
    </span>
  </RouterLink>
</template>
