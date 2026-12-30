<script setup>
import { watchEffect } from 'vue'
import { useRoute } from 'vue-router'
import { t } from './i18n'
import { meta } from './content/meta'
import Backdrop from './components/Backdrop.vue'

const route = useRoute()

watchEffect(() => {
  const page = meta[route.name]
  if (!page) return
  document.documentElement.dataset.profile = route.name
  document.title = t(page.title)
  document.querySelector('meta[name="description"]').content = t(page.description)
})

// takes the old page out of the flow without moving it on screen
function pinLeaving(el) {
  Object.assign(el.style, { position: 'fixed', inset: `${-window.scrollY}px 0 auto` })
}
</script>

<template>
  <Backdrop />
  <RouterView v-slot="{ Component, route: current }">
    <Transition name="page" @before-leave="pinLeaving">
      <div v-if="Component" :key="current.name"><component :is="Component" /></div>
    </Transition>
  </RouterView>
</template>
