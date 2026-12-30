import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

export const scroller = new Lenis({
  lerp: 0.09,
  autoRaf: true,
  allowNestedScroll: true,
  stopInertiaOnNavigate: true,
})

let blockedUntil = 0

window.addEventListener(
  'wheel',
  (event) => {
    if (performance.now() >= blockedUntil) return
    event.preventDefault()
    event.stopImmediatePropagation()
  },
  { capture: true, passive: false },
)

export function jumpToTop() {
  // trackpads keep sending wheel events after the click
  blockedUntil = performance.now() + 600
  scroller.scrollTo(0, { immediate: true, force: true })
  window.scrollTo(0, 0)
}
