import { motion, useInView, useReducedMotion } from 'framer-motion'
import { useRef } from 'react'
import { tech } from '../../data/tech'
import { cn } from '../../lib/cn'
import { popVariants } from '../../lib/jelly'
import Liquid from './Liquid'
import LogoTile from './LogoTile'

// Chips pop in once they clear the edge fades (8% of the strip) and pop out as they reach them.
const POP_VIEWPORT_MARGIN = '0px -40px'
const POP_AMOUNT = 0.6

const motionTags = { li: motion.li, span: motion.span }

/**
 * One technology (or a stacked pair) as a flat chip with liquid motion only (no glass surface). Two layers, so
 * each transform has one owner: the outer element pops in and out of the strip, and `Liquid`
 * swells and wobbles on hover and ripples on press.
 */
function TechChip({ item, order, as, rootRef, shouldReduceMotion }) {
  const [id, tuckedId] = [item].flat()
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
      <Liquid ripple className="group/chip items-center gap-2.5 rounded-xl px-2.5 py-2 text-ink dark:text-gray-100">
        <span className={cn('relative inline-flex shrink-0', tuckedId && 'mr-3')}>
          {/* Drawn first, so it lies under the main tile. */}
          {tuckedId && <LogoTile id={tuckedId} order={order + 1} className="absolute top-5.5 left-6 text-lg" />}
          <LogoTile id={id} order={order} className={cn('text-2xl', tuckedId && 'relative ring-2 ring-paper dark:ring-canvas')} />
        </span>
        <span className="text-xs font-medium sm:text-sm">
          {tech[id].label}
          {tuckedId && ` and ${tech[tuckedId].label}`}
        </span>
      </Liquid>
    </Component>
  )
}

/**
 * Infinite marquee of technologies. The list is rendered twice so the CSS
 * animation can loop seamlessly; the duplicate is hidden from assistive tech.
 * The animation pauses while offscreen and on hover, so a hovered chip holds still.
 *
 * @param {{ items: typeof import('../../data/tech').coreStack }} props
 */
export default function TechStackCarousel({ items }) {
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
      className="tech-carousel relative w-full overflow-hidden"
      role="region"
      tabIndex={0}
    >
      {/* Fades the strip itself at both edges: a page-coloured overlay would show against the sky.
          The mask also clips, so the padding here leaves room for tucked logos. */}
      <div className="mask-x-from-92% py-4">
        <div className="tech-carousel-track flex w-max">
          <ul aria-label="Technologies" className="flex shrink-0 gap-3 pr-3">
            {items.map((item, index) => (
              <TechChip key={String(item)} item={item} order={index} as="li" {...chipProps} />
            ))}
          </ul>
          <div aria-hidden="true" className="flex shrink-0 gap-3 pr-3">
            {items.map((item, index) => (
              <TechChip key={String(item)} item={item} order={index} as="span" {...chipProps} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
