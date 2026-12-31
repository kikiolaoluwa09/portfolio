import DetailPreview from '../components/preview/DetailPreview'
import DetailsButton from '../components/preview/DetailsButton'
import ProjectLinks from '../components/preview/ProjectLinks'
import { useDetailPreview } from '../components/preview/useDetailPreview'
import GlassCard from '../components/ui/GlassCard'
import ProjectCover from '../components/ui/ProjectCover'
import Reveal from '../components/ui/Reveal'
import Section from '../components/ui/Section'
import SketchUnderline from '../components/ui/SketchUnderline'
import TechChips from '../components/ui/TechChips'
import { projects } from '../data/projects'
import { cn } from '../lib/cn'

// Cards land as if dealt: neighbours come in leaning opposite ways.
const DEAL_TILT_DEG = 2.5

/** Pressing anywhere on the card opens its preview; its links keep working on their own. */
function ProjectCard({ project, index }) {
  const { title, icon, isContributed, description, points, screens, note, technologies } = project
  const preview = useDetailPreview()

  return (
    <Reveal
      amount={0.15}
      delay={(index % 3) * 0.07}
      tilt={index % 2 ? DEAL_TILT_DEG : -DEAL_TILT_DEG}
      // Each card spans two tracks, so an unfinished last row can start half a card in and sit centred.
      className="h-full sm:col-span-2 sm:max-lg:last:odd:col-start-2 lg:nth-last-2:nth-[3n+1]:col-start-2 lg:last:nth-[3n+1]:col-start-3"
    >
      <GlassCard onClick={preview.openFromCard} className="p-3 pb-4">
        <div className="relative z-10 flex h-full min-w-0 flex-col">
          <ProjectCover project={project} />

          <div className="mt-5 flex items-center gap-3 px-2">
            {icon && <img src={icon} alt="" decoding="async" className="size-9 shrink-0 rounded-[0.6rem]" />}
            <h3 className="relative text-xl leading-snug font-semibold break-words">
              {title}
              <SketchUnderline />
            </h3>
          </div>

          <p className="mt-3 mb-4 px-2 text-sm leading-relaxed text-pretty text-ink dark:text-gray-100">{description}</p>

          {/* Without screens the cover already shows these logos. */}
          <TechChips ids={technologies} label="Technologies used" isLogoOnly className={cn('mb-4 px-2', screens.length === 0 && 'sr-only')} />

          <div className="mt-auto flex flex-wrap gap-1 px-1">
            <DetailsButton subject={title} onClick={preview.open} />
            <ProjectLinks project={project} />
            {isContributed && (
              <span className="mr-1 ml-auto self-center rounded-full border border-line bg-white px-2.5 py-1 text-xs font-medium text-ink dark:border-white/15 dark:bg-surface dark:text-gray-100">
                Contributed
              </span>
            )}
          </div>
        </div>
      </GlassCard>

      <DetailPreview
        origin={preview.origin}
        onClose={preview.close}
        title={title}
        icon={icon}
        description={description}
        points={points}
        technologies={technologies}
        screens={screens}
        note={note}
      >
        <ProjectLinks project={project} variant="surface" />
      </DetailPreview>
    </Reveal>
  )
}

export default function Projects() {
  return (
    <Section id="projects" title="Projects" subtitle="Some of my recent work" className="max-w-6xl">
      <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-4 lg:grid-cols-6 lg:gap-6">
        {projects.map((project, index) => (
          <ProjectCard key={project.title} project={project} index={index} />
        ))}
      </div>
    </Section>
  )
}
