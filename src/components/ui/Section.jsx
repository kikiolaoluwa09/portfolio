import { cn } from '../../lib/cn'
import JellyTap from './JellyTap'
import Reveal from './Reveal'
import RisingWords from './RisingWords'
import TitleWave from './TitleWave'

// The words follow the title and its wave.
const SUBTITLE_DELAY_S = 0.3

/** Standard page section: anchor id, spacing, and an animated title block. */
export default function Section({ id, title, subtitle, className = 'max-w-6xl', children }) {
  const headingId = `${id}-title`

  return (
    <section id={id} aria-labelledby={headingId} className="scroll-mt-20 px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
      <div className={cn('mx-auto', className)}>
        <Reveal className="mb-8 text-center sm:mb-12 lg:mb-14">
          <h2 id={headingId} className="mb-2 text-3xl font-bold lg:text-4xl">
            <JellyTap className="bg-linear-to-r from-ink to-accent bg-clip-text text-transparent dark:from-white dark:to-gray-300">
              {title}
            </JellyTap>
          </h2>
          <TitleWave />
          {subtitle && (
            <p className="font-hand text-xl text-ink-muted lg:text-2xl dark:text-gray-100">
              <RisingWords text={subtitle} delay={SUBTITLE_DELAY_S} />
            </p>
          )}
        </Reveal>
        {children}
      </div>
    </section>
  )
}
