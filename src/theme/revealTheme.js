// Matches the rules in index.css.
const SWITCHING_CLASS = 'theme-switching'

let latest = null

/**
 * Applies a theme change as a circle that opens from `origin` over the old colours (View
 * Transitions API). Where that isn't supported, or with reduced motion, it just applies it.
 *
 * @param {Element} origin the pressed control
 * @param {() => void} applyTheme must update the DOM before it returns
 */
export function revealTheme(origin, applyTheme) {
  const shouldReduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!document.startViewTransition || shouldReduceMotion) {
    applyTheme()
    return
  }

  const { left, top, width, height } = origin.getBoundingClientRect()
  const x = left + width / 2
  const y = top + height / 2
  // Far enough to reach the corner furthest from the control.
  const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y))
  const root = document.documentElement
  root.style.setProperty('--reveal-x', `${x}px`)
  root.style.setProperty('--reveal-y', `${y}px`)
  root.style.setProperty('--reveal-radius', `${radius}px`)
  root.classList.add(SWITCHING_CLASS)

  const transition = document.startViewTransition(applyTheme)
  latest = transition
  // Rejects when a newer switch or a hidden tab skips the animation; the theme is applied anyway.
  transition.ready.catch(() => {})
  transition.finished.finally(() => {
    if (latest === transition) root.classList.remove(SWITCHING_CLASS)
  })
}
