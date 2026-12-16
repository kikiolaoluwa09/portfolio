import servicesImage from '../assets/services/workspace.png'
import ServiceCard from '../components/services/ServiceCard'
import TechStackCarousel from '../components/ui/TechStackCarousel'
import Section from '../components/ui/Section'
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
