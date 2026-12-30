import { startReveals } from './reveal'
import { scroller } from './scroll'

const MAX_WAIT = 5000

export async function closeSplash(ready) {
  const splash = document.getElementById('splash')
  const played = splash.getAnimations({ subtree: true }).map((animation) => animation.finished)
  const timeout = new Promise((resolve) => setTimeout(resolve, MAX_WAIT))

  await Promise.all([Promise.race([ready, timeout]), ...played])
  scroller.scrollTo(0, { immediate: true, force: true })

  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    setTimeout(startReveals, 250)
    await splash.animate(
      { transform: ['none', 'translateY(-100%)'] },
      { duration: 550, easing: 'cubic-bezier(0.7, 0, 0.3, 1)', fill: 'forwards' },
    ).finished
  }
  splash.remove()
}
