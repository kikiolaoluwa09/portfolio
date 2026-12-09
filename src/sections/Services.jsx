import servicesImage from '../assets/image-pc.png'
import TechStackCarousel from '../components/TechStackCarousel'
import Reveal from '../components/ui/Reveal'
import Section from '../components/ui/Section'
import { services } from '../data/services'
import { coreStack } from '../data/tech'

export default function Services() {
  return (
    <Section id="services" title="Services" subtitle="What I offer">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
        {services.map(({ Icon, title, description }, index) => (
          <Reveal key={title} as="article" delay={index * 0.06} className="card card-interactive p-6 sm:p-8">
            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-xl bg-linear-to-br from-gray-100 to-gray-200 dark:from-surface-hover dark:to-surface">
              <Icon aria-hidden="true" size={32} className="text-gray-600 dark:text-gray-100" />
            </div>
            <h3 className="mb-4 text-xl font-semibold">{title}</h3>
            <p className="font-hand leading-relaxed text-gray-600 dark:text-gray-100">{description}</p>
          </Reveal>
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
