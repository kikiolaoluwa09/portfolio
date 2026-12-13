import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { tech } from '../../data/tech'
import TechIcon from './TechIcon'

function TechChip({ id }) {
  return (
    <span className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-gray-200 bg-gray-100 px-3 py-2 text-gray-700 dark:border-gray-800 dark:bg-surface dark:text-gray-100">
      <TechIcon id={id} className="text-[18px]" />
      <span className="text-xs font-medium sm:text-sm">{tech[id].label}</span>
    </span>
  )
}

const edgeFade = 'pointer-events-none absolute inset-y-0 z-10 w-8 from-white to-transparent sm:w-16 dark:from-canvas'

/**
 * Infinite marquee of technologies. The list is rendered twice so the CSS
 * animation can loop seamlessly; the duplicate is hidden from assistive tech.
 * The animation pauses while offscreen.
 *
 * @param {{ ids: Array<keyof typeof tech> }} props
 */
export default function TechStackCarousel({ ids }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { margin: '100px 0px' })

  return (
    <div
      ref={ref}
      aria-label="Technology stack"
      aria-roledescription="carousel"
      data-paused={isInView ? undefined : ''}
      className="tech-carousel relative w-full overflow-hidden py-3"
      role="region"
      tabIndex={0}
    >
      <div aria-hidden="true" className={`${edgeFade} left-0 bg-linear-to-r`} />
      <div aria-hidden="true" className={`${edgeFade} right-0 bg-linear-to-l`} />

      <div className="tech-carousel-track flex w-max">
        <ul aria-label="Technologies" className="flex shrink-0 gap-3 pr-3">
          {ids.map((id) => (
            <li key={id}>
              <TechChip id={id} />
            </li>
          ))}
        </ul>
        <div aria-hidden="true" className="flex shrink-0 gap-3 pr-3">
          {ids.map((id) => (
            <TechChip key={id} id={id} />
          ))}
        </div>
      </div>
    </div>
  )
}
