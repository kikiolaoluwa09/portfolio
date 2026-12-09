import servicesImage from '../assets/image-pc.png'
import TechStackCarousel from '../components/TechStackCarousel'
import Reveal from '../components/ui/Reveal'
import Section from '../components/ui/Section'
import TechIcon from '../components/ui/TechIcon'
import { services } from '../data/services'
import { coreStack, tech } from '../data/tech'
import { cn } from '../lib/cn'

function ServiceCard({ service, index }) {
  const { Illustration, badge, glow, title, description, highlights, technologies } = service

  return (
    <Reveal
      as="article"
      delay={index * 0.08}
      className={cn(
        'card card-interactive group relative flex h-full flex-col overflow-hidden p-3 backdrop-blur-sm sm:p-6 lg:p-7',
        index % 2 === 1 && 'mt-6 md:mt-0',
      )}
    >
      <div
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute inset-0 bg-linear-to-br opacity-0 transition-opacity duration-200 group-hover:opacity-100',
          glow,
        )}
      />

      <div className="relative z-10 flex h-full flex-col">
        <div className="mb-3 flex items-center justify-end sm:mb-5">
          <span className="rounded-full border border-gray-200/80 bg-gray-100/80 px-2 py-0.5 text-[10px] font-medium tracking-wide text-gray-600 sm:px-3 sm:py-1 sm:text-xs dark:border-white/10 dark:bg-white/5 dark:text-gray-300">
            {badge}
          </span>
        </div>

        <Illustration className="mx-auto mb-3 h-24 w-full max-w-xs transition-transform duration-300 group-hover:scale-[1.03] sm:mb-6 sm:h-44 sm:max-w-sm lg:h-48" />

        <h3 className="mb-2 text-base font-semibold sm:mb-3 sm:text-xl lg:text-2xl">{title}</h3>
        <p className="mb-4 text-xs leading-relaxed text-gray-600 sm:mb-6 sm:text-sm lg:text-base dark:text-gray-300">
          {description}
        </p>

        <ul className="mb-5 space-y-2 sm:mb-6 sm:space-y-2.5">
          {highlights.map((text) => (
            <li key={text} className="flex items-start gap-2.5 text-xs text-gray-700 sm:text-sm dark:text-gray-200">
              <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gray-400 dark:bg-gray-500" />
              <span>{text}</span>
            </li>
          ))}
        </ul>

        <ul
          aria-label={`${title} technologies`}
          className="mt-auto flex flex-wrap gap-1.5 border-t border-gray-900/10 pt-3.5 sm:gap-2 sm:pt-4 dark:border-white/10"
        >
          {technologies.map((id) => (
            <li
              key={id}
              className="inline-flex items-center gap-1 rounded-full bg-gray-200/70 px-2.5 py-1 text-[11px] text-gray-700 sm:gap-1.5 sm:px-3 sm:text-xs dark:bg-gray-800/70 dark:text-gray-100"
            >
              <TechIcon id={id} className="text-xs sm:text-sm" />
              {tech[id]?.label ?? id}
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  )
}

export default function Services() {
  return (
    <Section id="services" title="Services" subtitle="What I offer">
      <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:gap-8">
        {services.map((service, index) => (
          <ServiceCard key={service.title} service={service} index={index} />
        ))}
      </div>

      <img
        src={servicesImage}
        alt="Web and mobile development services"
        loading="lazy"
        decoding="async"
        className="mt-8 block h-auto w-full rounded-2xl border border-gray-200/70 object-cover sm:mt-10 dark:border-gray-800/60"
      />

      <div className="mt-12 text-center sm:mt-14">
        <h3 className="mb-5 text-lg font-semibold text-gray-800 dark:text-white">Tech Stack</h3>
        <TechStackCarousel ids={coreStack} />
      </div>
    </Section>
  )
}
