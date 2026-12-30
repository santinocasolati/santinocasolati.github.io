import { createApp } from 'vue'
import App from './App.vue'
import { router } from './router'
import { reveal } from './reveal'
import { closeSplash } from './splash'
import './style.css'

createApp(App).use(router).directive('reveal', reveal).mount('#app')

closeSplash(router.isReady().then(() => document.fonts.ready))
