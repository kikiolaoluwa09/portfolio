import TimelineBar from '../components/experience/TimelineBar'
import TimelineDot from '../components/experience/TimelineDot'
import GlassCard from '../components/ui/GlassCard'
import Reveal from '../components/ui/Reveal'
import Section from '../components/ui/Section'
import { experience } from '../data/experience'

function RoleCard({ role, index, isLatest }) {
  const { title, company, period, description, achievements } = role

  return (
    <div className="group/role relative pl-7 sm:pl-10">
      <TimelineDot isLatest={isLatest} />

      <Reveal amount={0.15} delay={index * 0.05}>
        <GlassCard className="p-4 sm:p-6">
          <div className="mb-4 flex flex-col gap-1 md:flex-row md:items-center md:justify-between">
            <div>
              <h3 className="text-lg font-semibold sm:text-xl">{title}</h3>
              <p className="font-hand text-ink dark:text-gray-100">{company}</p>
            </div>
            <span className="font-hand mt-1 text-xs text-ink-muted sm:text-sm md:mt-0 dark:text-gray-100">{period}</span>
          </div>

          <p className="font-hand mb-4 text-sm text-ink sm:text-base dark:text-gray-100">{description}</p>

          <h4 className="mb-2 text-xs font-semibold text-ink sm:text-sm dark:text-gray-100">Key Achievements:</h4>
          <ul className="list-disc space-y-1 pl-5">
            {achievements.map((achievement) => (
              <li key={achievement} className="font-hand text-xs text-ink sm:text-sm dark:text-gray-100">
                {achievement}
              </li>
            ))}
          </ul>
        </GlassCard>
      </Reveal>
    </div>
  )
}

export default function Experience() {
  return (
    <Section id="experience" title="Experience" subtitle="My professional journey" className="max-w-4xl">
      <div className="relative space-y-6 sm:space-y-8">
        <TimelineBar />

        {experience.map((role, index) => (
          <RoleCard key={`${role.company}-${role.title}`} role={role} index={index} isLatest={index === 0} />
        ))}
      </div>
    </Section>
  )
}
