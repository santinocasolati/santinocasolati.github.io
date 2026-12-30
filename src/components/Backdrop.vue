<script setup>
import { onMounted, reactive, watch } from 'vue'
import { useRoute } from 'vue-router'
import AnimatedBackground from './AnimatedBackground.vue'

const SETTLE_MS = 900

const route = useRoute()
const mounted = reactive({ dev: false, game: false })
const active = reactive({ dev: false, game: false })
let settle

function show(profile) {
  mounted[profile] = true
  active[profile] = true
}

watch(
  () => route.name,
  (page) => {
    if (!page) return
    clearTimeout(settle)
    if (page === 'home') {
      show('dev')
      show('game')
      return
    }
    show(page)
    settle = setTimeout(() => (active[page === 'dev' ? 'game' : 'dev'] = false), SETTLE_MS)
  },
  { immediate: true },
)

onMounted(() => {
  const idle = window.requestIdleCallback ?? setTimeout
  setTimeout(() => idle(() => Object.assign(mounted, { dev: true, game: true })), 3500)
})
</script>

<template>
  <div class="split pointer-events-none fixed inset-0 -z-10" aria-hidden="true">
    <div class="side-dev"><AnimatedBackground v-if="mounted.dev" variant="dots" :active="active.dev" /></div>
    <div class="side-game"><AnimatedBackground v-if="mounted.game" variant="liquid" :active="active.game" /></div>
    <div class="split-edge"></div>
  </div>
</template>
