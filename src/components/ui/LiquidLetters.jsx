import { motion, useInView, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import { Fragment, useEffect, useRef } from 'react'
import { cn } from '../../lib/cn'

// Letters surface like something rising through water: an underdamped spring overshoots, and
// they arrive tall and narrow, then relax to their true shape.
const RISE_SPRING = { type: 'spring', stiffness: 120, damping: 12, mass: 1 }
const SHAPE_SPRING = { type: 'spring', stiffness: 160, damping: 11, mass: 1 }
const FADE_IN = { duration: 0.4, ease: 'easeOut' }
const SURFACED = { opacity: 1, y: '0%', scaleX: 1, scaleY: 1 }
const SUBMERGED = { opacity: 0, y: '110%', scaleX: 0.85, scaleY: 1.3 }
const BULGE_SPRING = { stiffness: 200, damping: 14, mass: 1 }

const components = { span: 'span', div: 'div' }

/** Distance-based swell for one letter, from its cached centre (null pointer = away). */
function useBulge(index, centersRef, pointerX, radius, scale) {
  const target = useTransform(pointerX, (x) => {
    const center = centersRef.current[index]
    if (x == null || center == null) return 0
    return Math.max(0, 1 - Math.abs(x - center) / radius)
  })
  const strength = useSpring(target, BULGE_SPRING)
  return {
    scaleY: useTransform(strength, (value) => 1 + value * scale),
    scaleX: useTransform(strength, (value) => 1 + value * scale * 0.5),
  }
}

function Letter({ letter, index, hasSurfaced, isVisible, centersRef, pointerX, timing, bulge }) {
  const swell = useBulge(index, centersRef, pointerX, bulge.radius, bulge.scale)
  const surfaceDelay = timing.delay + index * timing.stagger

  return (
    // The clip masks the rise; the matching padding/margin give the swell headroom without
    // moving the text.
    <span className="-mt-[0.15em] inline-block overflow-hidden pt-[0.15em]">
      <motion.span
        initial={SUBMERGED}
        animate={hasSurfaced ? SURFACED : undefined}
        transition={{
          opacity: { ...FADE_IN, delay: surfaceDelay },
          y: { ...RISE_SPRING, delay: surfaceDelay },
          scaleX: { ...SHAPE_SPRING, delay: surfaceDelay },
          scaleY: { ...SHAPE_SPRING, delay: surfaceDelay },
        }}
        style={{ transformOrigin: 'bottom center' }}
        className="inline-block"
      >
        {/* The endless swell is CSS (animate-brand-wave) so it runs on the compositor. */}
        <span
          style={{ animationDelay: `${surfaceDelay + index * timing.wavePhase}s` }}
          className={cn('inline-block', hasSurfaced && 'animate-brand-wave', !isVisible && '[animation-play-state:paused]')}
        >
          <motion.span data-letter style={{ ...swell, transformOrigin: 'bottom center' }} className="inline-block">
            {letter}
          </motion.span>
        </span>
      </motion.span>
    </span>
  )
}

/** Splits text into words of indexed letters; words stay unbroken so lines wrap between them. */
function toWords(text) {
  let index = 0
  return text.split(' ').map((word) => [...word].map((letter) => ({ letter, index: index++ })))
}

/**
 * Text whose letters rise in like water, bob on a slow swell and bulge near the cursor (the
 * footer watermark and the Hero name). It's decorative and aria-hidden: the caller provides the
 * accessible text (e.g. `aria-label` on the heading). It listens for the pointer on its parent
 * element, measuring letter centres once per visit. The swell pauses offscreen; reduced motion
 * renders plain text.
 *
 * @param {{ text: string, as?: 'span' | 'div', play?: boolean, delay?: number, stagger?: number,
 *   wavePhase?: number, bulgeRadius?: number, bulgeScale?: number, className?: string }} props
 *   `play` holds the rise back (e.g. until the intro loader is gone).
 */
export default function LiquidLetters({
  text,
  as = 'span',
  play = true,
  delay = 0,
  stagger = 0.09,
  wavePhase = 0.45,
  bulgeRadius = 260,
  bulgeScale = 0.07,
  className,
}) {
  const ref = useRef(null)
  const hasBeenSeen = useInView(ref, { once: true, amount: 0.05 })
  const isVisible = useInView(ref)
  const shouldReduceMotion = useReducedMotion()
  const pointerX = useMotionValue(null)
  const centersRef = useRef([])
  const Component = components[as]

  useEffect(() => {
    const host = ref.current?.parentElement
    if (!host || shouldReduceMotion) return undefined

    const handleEnter = () => {
      centersRef.current = [...ref.current.querySelectorAll('[data-letter]')].map((letter) => {
        const rect = letter.getBoundingClientRect()
        return rect.left + rect.width / 2
      })
    }
    const handleMove = (event) => {
      if (event.pointerType === 'mouse') pointerX.set(event.clientX)
    }
    const handleLeave = () => pointerX.set(null)

    host.addEventListener('pointerenter', handleEnter)
    host.addEventListener('pointermove', handleMove)
    host.addEventListener('pointerleave', handleLeave)
    return () => {
      host.removeEventListener('pointerenter', handleEnter)
      host.removeEventListener('pointermove', handleMove)
      host.removeEventListener('pointerleave', handleLeave)
    }
  }, [pointerX, shouldReduceMotion])

  if (shouldReduceMotion) {
    return (
      <Component aria-hidden="true" className={className}>
        {text}
      </Component>
    )
  }

  const shared = {
    hasSurfaced: hasBeenSeen && play,
    isVisible,
    centersRef,
    pointerX,
    timing: { delay, stagger, wavePhase },
    bulge: { radius: bulgeRadius, scale: bulgeScale },
  }

  return (
    <Component ref={ref} aria-hidden="true" className={className}>
      {toWords(text).map((word, wordIndex) => (
        <Fragment key={wordIndex}>
          {wordIndex > 0 && ' '}
          <span className="inline-block whitespace-nowrap">
            {word.map(({ letter, index }) => (
              <Letter key={index} letter={letter} index={index} {...shared} />
            ))}
          </span>
        </Fragment>
      ))}
    </Component>
  )
}
