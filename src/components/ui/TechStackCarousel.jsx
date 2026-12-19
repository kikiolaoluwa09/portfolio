import { motion, useInView, useReducedMotion } from 'framer-motion'
import { useRef } from 'react'
import { tech } from '../../data/tech'
import { popVariants } from '../../lib/jelly'
import Liquid from './Liquid'
import TechIcon from './TechIcon'

// Chips pop in once they clear the edge fades (w-8 / sm:w-16) and pop out as they reach them.
const POP_VIEWPORT_MARGIN = '0px -40px'
const POP_AMOUNT = 0.6

const motionTags = { li: motion.li, span: motion.span }

/**
 * One technology as a flat chip with liquid motion only (no glass surface). Two layers, so
 * each transform has one owner: the outer element pops in and out of the strip, and `Liquid`
 * swells and wobbles on hover and ripples on press.
 */
function TechChip({ id, as, rootRef, shouldReduceMotion }) {
  const Component = motionTags[as]
  const popProps = shouldReduceMotion
    ? {}
    : {
        variants: popVariants,
        initial: 'hidden',
        whileInView: 'shown',
        viewport: { root: rootRef, once: false, amount: POP_AMOUNT, margin: POP_VIEWPORT_MARGIN },
      }

  return (
    <Component className="flex shrink-0" {...popProps}>
      <Liquid ripple className="group/chip items-center gap-2 rounded-lg border border-line bg-mist px-3 py-2 text-ink-muted dark:border-gray-800 dark:bg-surface dark:text-gray-100">
        <TechIcon
          id={id}
          className="text-[18px] transition-transform duration-300 ease-jelly group-hover/chip:-rotate-12 group-hover/chip:scale-125 group-active/chip:-rotate-12 group-active/chip:scale-125 motion-reduce:transition-none motion-reduce:transform-none"
        />
        <span className="text-xs font-medium sm:text-sm">{tech[id].label}</span>
      </Liquid>
    </Component>
  )
}

const edgeFade = 'pointer-events-none absolute inset-y-0 z-10 w-8 from-paper to-transparent sm:w-16 dark:from-canvas'

/**
 * Infinite marquee of technologies. The list is rendered twice so the CSS
 * animation can loop seamlessly; the duplicate is hidden from assistive tech.
 * The animation pauses while offscreen and on hover, so a hovered chip holds still.
 *
 * @param {{ ids: Array<keyof typeof tech> }} props
 */
export default function TechStackCarousel({ ids }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { margin: '100px 0px' })
  const shouldReduceMotion = useReducedMotion()
  const chipProps = { rootRef: ref, shouldReduceMotion }

  return (
    <div
      ref={ref}
      aria-label="Technology stack"
      aria-roledescription="carousel"
      data-paused={isInView ? undefined : ''}
      className="tech-carousel relative w-full overflow-hidden py-4"
      role="region"
      tabIndex={0}
    >
      <div aria-hidden="true" className={`${edgeFade} left-0 bg-linear-to-r`} />
      <div aria-hidden="true" className={`${edgeFade} right-0 bg-linear-to-l`} />

      <div className="tech-carousel-track flex w-max">
        <ul aria-label="Technologies" className="flex shrink-0 gap-3 pr-3">
          {ids.map((id) => (
            <TechChip key={id} id={id} as="li" {...chipProps} />
          ))}
        </ul>
        <div aria-hidden="true" className="flex shrink-0 gap-3 pr-3">
          {ids.map((id) => (
            <TechChip key={id} id={id} as="span" {...chipProps} />
          ))}
        </div>
      </div>
    </div>
  )
}
