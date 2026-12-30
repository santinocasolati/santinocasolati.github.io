import { nextTick, ref } from 'vue'

export const theme = ref(document.documentElement.dataset.theme)

async function apply(value) {
  const root = document.documentElement
  root.classList.add('no-transitions')
  root.dataset.theme = value
  theme.value = value
  await nextTick()
  document.body.offsetHeight // force reflow
  root.classList.remove('no-transitions')
}

export function toggleTheme(event) {
  const next = theme.value === 'dark' ? 'light' : 'dark'
  try {
    localStorage.setItem('theme', next)
  } catch {
  }

  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduced || !document.startViewTransition) return apply(next)

  const box = event.currentTarget.getBoundingClientRect()
  const x = box.left + box.width / 2
  const y = box.top + box.height / 2
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))

  document.startViewTransition(() => apply(next)).ready.then(
    () =>
      document.documentElement.animate(
        { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 650, easing: 'cubic-bezier(0.65, 0, 0.35, 1)', pseudoElement: '::view-transition-new(root)' },
      ),
    () => {},
  )
}
