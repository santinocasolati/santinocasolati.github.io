const STEP_MS = 80
const MAX_STEPS = 8

const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
const waiting = new Set()
let observer
let resume

function enter(entries) {
  let step = 0
  for (const { isIntersecting, boundingClientRect, target } of entries) {
    if (!isIntersecting) continue
    observer.unobserve(target)
    const turn = boundingClientRect.bottom > 0 ? Math.min(step++, MAX_STEPS) : 0
    target.style.setProperty('--reveal-delay', `${turn * STEP_MS}ms`)
    target.dataset.reveal = 'in'
  }
}

export function startReveals() {
  // huge top margin: whatever was skipped above also counts as seen
  observer = new IntersectionObserver(enter, {
    root: document,
    rootMargin: '100000px 0px 0px 0px',
  })
  waiting.forEach((el) => observer.observe(el))
  waiting.clear()
}

export function holdReveals(ms) {
  observer?.disconnect()
  observer = undefined
  clearTimeout(resume)
  resume = setTimeout(startReveals, ms)
}

export const reveal = {
  mounted(el, { value }) {
    if (reduced || value === false) return
    el.dataset.reveal = 'wait'
    if (value) el.dataset.revealKind = value

    const finish = (event) => {
      if (event.target !== el) return
      delete el.dataset.reveal
      delete el.dataset.revealKind
      el.style.removeProperty('--reveal-delay')
    }
    el.addEventListener('animationend', finish)
    el.addEventListener('animationcancel', finish)

    if (observer) observer.observe(el)
    else waiting.add(el)
  },
  unmounted(el) {
    waiting.delete(el)
    observer?.unobserve(el)
  },
}
