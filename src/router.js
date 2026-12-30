import { START_LOCATION, createRouter, createWebHistory } from 'vue-router'
import { holdReveals } from './reveal'
import { jumpToTop, scroller } from './scroll'

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: () => import('./views/HomeView.vue') },
    { path: '/dev', name: 'dev', component: () => import('./views/DevView.vue') },
    { path: '/game', name: 'game', component: () => import('./views/GameView.vue') },
    { path: '/:rest(.*)*', redirect: (to) => ({ name: 'home', query: to.query }) },
  ],
  // Lenis does the scrolling, hence the false
  scrollBehavior(to, from, savedPosition) {
    if (to.name !== from.name) {
      jumpToTop()
      return false
    }
    if (to.hash === from.hash && to.fullPath !== from.fullPath) return false

    if (savedPosition) scroller.scrollTo(savedPosition.top, { immediate: true })
    else scroller.scrollTo(to.hash || 0)
    return false
  },
})

router.beforeEach((to, from) => {
  if (from === START_LOCATION && to.hash) return { path: to.path, query: to.query, replace: true }
})

router.beforeResolve((to, from) => {
  if (from !== START_LOCATION && to.name !== from.name) holdReveals(350)
})
