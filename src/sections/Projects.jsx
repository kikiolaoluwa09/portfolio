import { ExternalLink } from 'lucide-react'
import Button from '../components/ui/Button'
import GlassCard from '../components/ui/GlassCard'
import Reveal from '../components/ui/Reveal'
import Section from '../components/ui/Section'
import SketchUnderline from '../components/ui/SketchUnderline'
import TechChips from '../components/ui/TechChips'
import TechIcon from '../components/ui/TechIcon'
import { projects } from '../data/projects'
import { cn } from '../lib/cn'

// Cards land as if dealt: neighbours come in leaning opposite ways.
const DEAL_TILT_DEG = 2.5

function ProjectCard({ project, index }) {
  const { title, description, technologies, githubUrl, liveUrl } = project

  return (
    <Reveal
      amount={0.15}
      delay={(index % 3) * 0.08}
      tilt={index % 2 ? DEAL_TILT_DEG : -DEAL_TILT_DEG}
      className={cn(
        'h-full',
        // Stagger the two-column tablet layout, but keep phone cards in a clean single column.
        index % 2 === 1 && 'sm:mt-6 lg:mt-0',
      )}
    >
      <GlassCard className="p-3 sm:p-5 lg:p-6">
        <div className="relative z-10 flex h-full min-w-0 flex-col">
          <h3 className="relative mb-3 break-words text-base font-semibold leading-snug sm:mb-4 sm:text-xl">
            {title}
            <SketchUnderline />
          </h3>

          <p className="mb-3 text-sm leading-relaxed text-ink sm:mb-4 dark:text-gray-100">
            {description}
          </p>

          <TechChips ids={technologies} label="Technologies used" className="mb-3 sm:mb-4" />

          <div className="mt-auto flex flex-wrap gap-1 border-t border-line pt-3 sm:gap-4 sm:pt-4 dark:border-gray-700">
            {githubUrl && (
              <Button
                href={githubUrl}
                external
                variant="ghost"
                size="sm"
                className="items-center whitespace-nowrap pointer-coarse:min-h-11"
                icon={
                  <TechIcon
                    id="github"
                    className="text-base transition-transform duration-300 ease-jelly group-hover/button:scale-115 group-hover/button:-rotate-12 group-active/button:scale-115 group-active/button:-rotate-12 motion-reduce:transition-none motion-reduce:transform-none"
                  />
                }
                aria-label={`${title} source code on GitHub`}
              >
                Code
              </Button>
            )}
            {liveUrl && (
              <Button
                href={liveUrl}
                external
                variant="ghost"
                size="sm"
                className="items-center whitespace-nowrap pointer-coarse:min-h-11"
                icon={
                  // Nudges up and out, the way the link goes.
                  <ExternalLink
                    aria-hidden="true"
                    size={14}
                    className="transition-transform duration-300 ease-jelly group-hover/button:translate-x-0.5 group-hover/button:-translate-y-0.5 group-active/button:translate-x-0.5 group-active/button:-translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none"
                  />
                }
                aria-label={`${title} live demo`}
              >
                Live Demo
              </Button>
            )}
          </div>
        </div>
      </GlassCard>
    </Reveal>
  )
}

export default function Projects() {
  return (
    <Section id="projects" title="Projects" subtitle="Some of my recent work">
      <div className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 sm:gap-5 md:gap-6 lg:grid-cols-3 lg:gap-8">
        {projects.map((project, index) => (
          <ProjectCard key={project.title} project={project} index={index} />
        ))}
      </div>
    </Section>
  )
}
