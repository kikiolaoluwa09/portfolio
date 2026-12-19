import { useEffect } from 'react'
import { INTERACTIVE } from '../../lib/interactive'
import { FLOAT_POSE, IDLE_TRICKS, reachPose } from './poses'

const ICONS = 'main svg, footer svg'
const ICON_SIZE_PX = { min: 10, max: 44 } // leaves out illustrations and title waves
// Only icons in the bottom-right part of the screen are ever measured.
const WATCH_AREA = '-45% 0px 0px -25%'

const TICK_MS = 140
const NOTICE_PX = 230
const ARM_PX = 70
const GREET_PX = 150
const ATTENTION_MS = 3500 // then it gets bored, and looks for the next icon
const TRICK_GAP_MS = { min: 4500, max: 9000 }
const GLANCE_MS = 1000

// How far it leaves its corner to meet an icon.
const DRIFT_SHARE = 0.35
const MAX_DRIFT_PX = 44
// Rises clear of the footer's bottom row ("Back to top") at the end of the page.
const FOOTER_CLEARANCE_PX = 76

const SCROLL_FORCE = 0.02

const ICON_POP = [
  { transform: 'scale(1)' },
  { transform: 'scale(1.5, 1.35) rotate(-14deg)' },
  { transform: 'scale(0.85, 1.05) rotate(8deg)' },
  { transform: 'scale(1.12, 1.02) rotate(-3deg)' },
  { transform: 'scale(1)' },
]

const clamp = (value, min, max) => Math.min(max, Math.max(min, value))

function pickTrick(last) {
  const choices = IDLE_TRICKS.filter((name) => name !== last)
  return choices[Math.floor(Math.random() * choices.length)]
}

/**
 * Gives the touch companion a mind of its own. It watches for page icons coming near its corner:
 * it looks, leans and floats toward the closest one, reaches out, and gives it a tap that makes
 * the icon pop. With nothing near it performs tricks. It glances at taps, does a trick when
 * tapped itself, and is buffeted by scrolling.
 *
 * @param {{ boxRef: import('react').RefObject<HTMLElement>, stage: object | null, isStill: boolean,
 *   x: import('framer-motion').MotionValue<number>, y: import('framer-motion').MotionValue<number> }} options
 */
export function useCompanionLife({ boxRef, stage, isStill, x, y }) {
  useEffect(() => {
    if (!stage || isStill) return undefined

    const box = boxRef.current
    const nearby = new Set()
    const noticedAt = new WeakMap()
    const greeted = new WeakSet()
    const footer = document.querySelector('footer')
    let lastTrick = null
    let nextTrickAt = performance.now() + TRICK_GAP_MS.min
    let glance = null // { x, y, until } in viewport px
    let lastScrollY = window.scrollY

    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (isIntersecting) nearby.add(target)
          else {
            // Forgotten once out of sight, so it is greeted again next time.
            nearby.delete(target)
            noticedAt.delete(target)
            greeted.delete(target)
          }
        }
      },
      { rootMargin: WATCH_AREA },
    )
    for (const icon of document.querySelectorAll(ICONS)) observer.observe(icon)

    // Layout position, so its own drifting is not included.
    const home = () => ({
      x: box.offsetLeft + box.offsetWidth / 2,
      y: box.offsetTop + box.offsetHeight / 2,
    })

    function closestIcon(from, now) {
      let best = null
      for (const icon of nearby) {
        if (now - (noticedAt.get(icon) ?? now) > ATTENTION_MS) continue
        const rect = icon.getBoundingClientRect()
        if (rect.width < ICON_SIZE_PX.min || rect.width > ICON_SIZE_PX.max) continue
        const dx = rect.x + rect.width / 2 - from.x
        const dy = rect.y + rect.height / 2 - from.y
        const distance = Math.hypot(dx, dy)
        if (distance < (best?.distance ?? NOTICE_PX)) best = { icon, dx, dy, distance }
      }
      return best
    }

    function perform(now) {
      lastTrick = pickTrick(lastTrick)
      stage.play(lastTrick)
      nextTrickAt = now + TRICK_GAP_MS.min + Math.random() * (TRICK_GAP_MS.max - TRICK_GAP_MS.min)
    }

    function meet({ icon, dx, dy, distance }, now) {
      if (!noticedAt.has(icon)) noticedAt.set(icon, now)
      const closeness = clamp(1 - (distance - ARM_PX) / (NOTICE_PX - ARM_PX), 0, 1)
      stage.setPose(reachPose(dx, -dy, closeness))
      stage.look(clamp(dx / ARM_PX, -1, 1), clamp(-dy / ARM_PX, -1, 1))
      if (distance < GREET_PX && !greeted.has(icon) && !stage.isPerforming()) {
        greeted.add(icon)
        stage.play('highFive')
        icon.animate(ICON_POP, { duration: 650, easing: 'ease-out' })
      }
    }

    function rest(from, now) {
      stage.setPose(FLOAT_POSE)
      if (glance && now < glance.until) {
        stage.look(clamp((glance.x - from.x) / NOTICE_PX, -1, 1), clamp((from.y - glance.y) / NOTICE_PX, -1, 1))
        return
      }
      stage.look(0, 0)
      if (now > nextTrickAt && !stage.isPerforming()) perform(now)
    }

    function tick() {
      // Nothing to draw while the photo viewer covers it.
      const isCovered = document.querySelector('[aria-modal="true"]') !== null
      stage.setRunning(!isCovered)
      if (isCovered || document.hidden) return

      const now = performance.now()
      const from = home()
      const target = closestIcon(from, now)
      if (target) meet(target, now)
      else rest(from, now)

      const belowFold = footer ? footer.getBoundingClientRect().bottom - window.innerHeight : Infinity
      const lift = clamp(FOOTER_CLEARANCE_PX - belowFold, 0, FOOTER_CLEARANCE_PX)
      x.set(clamp((target?.dx ?? 0) * DRIFT_SHARE, -MAX_DRIFT_PX, 0))
      y.set(clamp((target?.dy ?? 0) * DRIFT_SHARE, -MAX_DRIFT_PX, 0) - lift)
    }

    const handleScroll = () => {
      stage.push(clamp((window.scrollY - lastScrollY) * SCROLL_FORCE, -1, 1))
      lastScrollY = window.scrollY
    }

    const handlePress = (event) => {
      const now = performance.now()
      glance = { x: event.clientX, y: event.clientY, until: now + GLANCE_MS }
      // It ignores pointers so it can never block the page; a tap on it counts only when there is
      // nothing clickable underneath.
      const rect = box.getBoundingClientRect()
      const isOnBox =
        event.clientX > rect.left && event.clientX < rect.right && event.clientY > rect.top && event.clientY < rect.bottom
      if (isOnBox && !event.target.closest?.(INTERACTIVE)) perform(now)
    }

    stage.setRunning(true)
    const timer = setInterval(tick, TICK_MS)
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('pointerdown', handlePress, { passive: true })

    return () => {
      clearInterval(timer)
      observer.disconnect()
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('pointerdown', handlePress)
    }
  }, [boxRef, stage, isStill, x, y])
}
