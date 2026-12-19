import { motion } from 'framer-motion'
import TimelineBar from '../components/experience/TimelineBar'
import TimelineDot from '../components/experience/TimelineDot'
import BulletList from '../components/ui/BulletList'
import GlassCard from '../components/ui/GlassCard'
import Reveal from '../components/ui/Reveal'
import Section from '../components/ui/Section'
import { experience } from '../data/experience'
import { usePopReveal } from '../hooks/usePopReveal'
import { popVariants } from '../lib/jelly'

function RoleCard({ role, index, isLatest }) {
  const { title, company, period, description, achievements } = role
  const periodReveal = usePopReveal(popVariants)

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
            <motion.span
              {...periodReveal}
              className="font-hand mt-1 w-fit origin-left text-xs text-ink-muted sm:text-sm md:mt-0 md:origin-right dark:text-gray-100"
            >
              {period}
            </motion.span>
          </div>

          <p className="font-hand mb-4 text-sm text-ink sm:text-base dark:text-gray-100">{description}</p>

          <h4 className="mb-2 text-xs font-semibold text-ink sm:text-sm dark:text-gray-100">Key Achievements:</h4>
          <BulletList items={achievements} className="font-hand space-y-1.5" />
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
