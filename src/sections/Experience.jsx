import GlassCard from '../components/ui/GlassCard'
import Reveal from '../components/ui/Reveal'
import Section from '../components/ui/Section'
import { experience } from '../data/experience'

function RoleCard({ role, index, isLatest }) {
  const { title, company, period, description, achievements } = role

  return (
    <div className="group/role relative pl-7 sm:pl-10">
      {/* Timeline dot aligned on the vertical bar; it swells when its role card is hovered. */}
      <span
        aria-hidden="true"
        className="absolute top-6 left-2 flex h-3.5 w-3.5 -translate-x-1/2 items-center justify-center rounded-full border-2 border-gray-300 bg-white ring-4 ring-white transition-[color,border-color,scale] duration-300 ease-jelly group-hover/role:scale-130 group-hover/role:border-gray-500 motion-reduce:transition-none motion-reduce:group-hover/role:scale-100 sm:top-7 sm:left-3 sm:h-4 sm:w-4 dark:border-gray-600 dark:bg-canvas dark:ring-canvas dark:group-hover/role:border-gray-400"
      >
        {/* The current role sends out slow rings, like a drop landing on the timeline. */}
        {isLatest && (
          <span className="absolute inset-0 rounded-full border-2 border-gray-900/40 motion-safe:animate-water-ring dark:border-white/40" />
        )}
        <span
          className={
            isLatest
              ? 'h-1.5 w-1.5 rounded-full bg-gray-900 dark:bg-white'
              : 'h-1.5 w-1.5 rounded-full bg-gray-400 dark:bg-gray-500'
          }
        />
      </span>

      <Reveal amount={0.15} delay={index * 0.05}>
        <GlassCard className="p-4 sm:p-6">
          <div className="mb-4 flex flex-col gap-1 md:flex-row md:items-center md:justify-between">
            <div>
              <h3 className="text-lg font-semibold sm:text-xl">{title}</h3>
              <p className="font-hand text-gray-800 dark:text-gray-100">{company}</p>
            </div>
            <span className="font-hand mt-1 text-xs text-gray-700 sm:text-sm md:mt-0 dark:text-gray-100">{period}</span>
          </div>

          <p className="font-hand mb-4 text-sm text-gray-800 sm:text-base dark:text-gray-100">{description}</p>

          <h4 className="mb-2 text-xs font-semibold text-gray-800 sm:text-sm dark:text-gray-100">Key Achievements:</h4>
          <ul className="list-disc space-y-1 pl-5">
            {achievements.map((achievement) => (
              <li key={achievement} className="font-hand text-xs text-gray-800 sm:text-sm dark:text-gray-100">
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
        {/* Continuous vertical timeline bar */}
        <div
          aria-hidden="true"
          className="absolute top-6 bottom-6 left-2 w-0.5 -translate-x-1/2 rounded-full bg-linear-to-b from-gray-300 via-gray-300 to-transparent sm:top-7 sm:bottom-7 sm:left-3 dark:from-gray-700 dark:via-gray-700"
        />

        {experience.map((role, index) => (
          <RoleCard key={`${role.company}-${role.title}`} role={role} index={index} isLatest={index === 0} />
        ))}
      </div>
    </Section>
  )
}
