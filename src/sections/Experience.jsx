import Reveal from '../components/ui/Reveal'
import Section from '../components/ui/Section'
import { experience } from '../data/experience'

function RoleCard({ role, index }) {
  const { title, company, period, description, achievements } = role

  return (
    <Reveal as="article" amount={0.15} delay={index * 0.05} className="card p-5 sm:p-6">
      <div className="mb-4 flex flex-col gap-1 md:flex-row md:items-center md:justify-between">
        <div>
          <h3 className="text-xl font-semibold">{title}</h3>
          <p className="font-hand text-gray-600 dark:text-gray-100">{company}</p>
        </div>
        <span className="font-hand mt-2 text-sm text-gray-400 md:mt-0 dark:text-gray-200">{period}</span>
      </div>

      <p className="font-hand mb-4 text-gray-700 dark:text-gray-100">{description}</p>

      <h4 className="mb-2 text-sm font-semibold text-gray-600 dark:text-gray-100">Key Achievements:</h4>
      <ul className="list-disc space-y-1 pl-5">
        {achievements.map((achievement) => (
          <li key={achievement} className="font-hand text-sm text-gray-700 dark:text-gray-100">
            {achievement}
          </li>
        ))}
      </ul>
    </Reveal>
  )
}

export default function Experience() {
  return (
    <Section id="experience" title="Experience" subtitle="My professional journey" className="max-w-4xl">
      <div className="space-y-6 sm:space-y-8">
        {experience.map((role, index) => (
          <RoleCard key={`${role.company}-${role.title}`} role={role} index={index} />
        ))}
      </div>
    </Section>
  )
}
