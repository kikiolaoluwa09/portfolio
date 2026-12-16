import GlassCard from '../ui/GlassCard'
import Reveal from '../ui/Reveal'
import TechChips from '../ui/TechChips'
import ServiceIllustration from './ServiceIllustration'

/** @param {{ service: import('../../data/services').Service, index: number }} props */
export default function ServiceCard({ service, index }) {
  const { illustration, badge, title, description, highlights, technologies } = service

  return (
    <Reveal
      delay={index * 0.08}
      className="h-full"
    >
      <GlassCard className="p-3 sm:p-6 lg:p-7">
        <div className="relative z-10 flex h-full flex-col">
          <div className="mb-3 flex items-center justify-end sm:mb-5">
            <span className="rounded-full border border-gray-200 bg-gray-100 px-2 py-0.5 text-[10px] font-medium tracking-wide text-gray-800 sm:px-3 sm:py-1 sm:text-xs dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100">
              {badge}
            </span>
          </div>

          <ServiceIllustration
            illustration={illustration}
            className="mx-auto mb-3 max-w-sm transition-transform duration-500 ease-jelly group-hover:scale-[1.03] sm:mb-6 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />

          <h3 className="mb-2 text-base font-semibold sm:mb-3 sm:text-xl lg:text-2xl">{title}</h3>
          <p className="mb-4 text-sm leading-relaxed text-gray-800 sm:mb-6 lg:text-base dark:text-gray-100">
            {description}
          </p>

          <ul className="mb-5 space-y-2 sm:mb-6 sm:space-y-2.5">
            {highlights.map((text) => (
              <li key={text} className="group/item flex items-start gap-2.5 text-xs text-gray-800 sm:text-sm dark:text-gray-100">
                <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gray-600 transition-transform duration-300 ease-jelly group-hover/item:scale-175 motion-reduce:transition-none motion-reduce:transform-none dark:bg-gray-300" />
                <span>{text}</span>
              </li>
            ))}
          </ul>

          <TechChips
            ids={technologies}
            label={`${title} technologies`}
            className="mt-auto border-t border-gray-300 pt-3.5 sm:pt-4 dark:border-gray-700"
          />
        </div>
      </GlassCard>
    </Reveal>
  )
}
