import servicesImage from '../assets/services/workspace.png'
import ServiceCard from '../components/services/ServiceCard'
import JellyTap from '../components/ui/JellyTap'
import Liquid from '../components/ui/Liquid'
import Reveal from '../components/ui/Reveal'
import Section from '../components/ui/Section'
import TechStackCarousel from '../components/ui/TechStackCarousel'
import { services } from '../data/services'
import { coreStack } from '../data/tech'

export default function Services() {
  return (
    <Section id="services" title="Services" subtitle="What I offer">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:gap-8">
        {services.map((service, index) => (
          <ServiceCard key={service.title} service={service} index={index} />
        ))}
      </div>

      <Reveal className="mt-8 sm:mt-10">
        {/* White text so the press ripple shows on the dark screenshot. */}
        <Liquid as="div" preset="card" ripple className="rounded-2xl text-white">
          <img
            src={servicesImage}
            alt="Web and mobile development services"
            loading="lazy"
            decoding="async"
            className="block h-auto w-full rounded-2xl border border-line object-cover dark:border-gray-800/60"
          />
        </Liquid>
      </Reveal>

      <div className="mt-12 text-center sm:mt-14">
        <h3 className="mb-5 text-lg font-semibold text-ink dark:text-white">
          <JellyTap>Tech Stack</JellyTap>
        </h3>
        <TechStackCarousel ids={coreStack} />
      </div>
    </Section>
  )
}
