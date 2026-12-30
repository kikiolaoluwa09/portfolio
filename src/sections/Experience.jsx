import CompanyLabel from '../components/experience/CompanyLabel'
import TimelineBar from '../components/experience/TimelineBar'
import TimelineDot from '../components/experience/TimelineDot'
import BulletList from '../components/ui/BulletList'
import Reveal from '../components/ui/Reveal'
import Section from '../components/ui/Section'
import SketchUnderline from '../components/ui/SketchUnderline'
import { experience } from '../data/experience'

function RoleEntry({ role }) {
  const { title, description, achievements, isCurrent } = role

  return (
    <li className="group group/role relative grid gap-4 pl-9 md:grid-cols-[16rem_minmax(0,1fr)] md:gap-24 md:pl-0">
      <TimelineDot isCurrent={isCurrent} />
      {/* Stays in view while a long role scrolls past it. */}
      <Reveal className="self-start md:sticky md:top-28">
        <CompanyLabel role={role} />
      </Reveal>

      <Reveal delay={0.06} amount={0.15}>
        <h3 className="relative w-fit text-xl leading-snug font-semibold text-ink md:text-2xl dark:text-white">
          {title}
          <SketchUnderline />
        </h3>
        {description && (
          <p className="mt-3 max-w-[60ch] text-base leading-relaxed text-pretty text-ink dark:text-gray-100">{description}</p>
        )}
        <BulletList items={achievements} className="mt-4 max-w-[62ch] space-y-2.5 text-sm leading-relaxed sm:text-base" />
      </Reveal>
    </li>
  )
}

export default function Experience() {
  return (
    <Section id="experience" title="Experience" subtitle="My professional journey" className="max-w-5xl">
      <div className="relative">
        <TimelineBar />
        <ol className="space-y-14 md:space-y-20">
          {experience.map((role) => (
            <RoleEntry key={`${role.company}-${role.title}`} role={role} />
          ))}
        </ol>
      </div>
    </Section>
  )
}
