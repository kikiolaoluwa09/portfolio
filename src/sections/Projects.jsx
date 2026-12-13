import { ExternalLink } from 'lucide-react'
import Button from '../components/ui/Button'
import Reveal from '../components/ui/Reveal'
import Section from '../components/ui/Section'
import TechIcon from '../components/ui/TechIcon'
import { projects } from '../data/projects'
import { tech } from '../data/tech'
import { cn } from '../lib/cn'

function ProjectCard({ project, index }) {
  const { title, description, technologies, githubUrl, liveUrl } = project

  return (
    <Reveal
      as="article"
      amount={0.15}
      delay={(index % 3) * 0.06}
      className={cn(
        'card card-interactive group relative flex h-full flex-col overflow-hidden p-3 sm:p-5 lg:p-6',
        // Offset alternate cards in the 2-column mobile grid so one column sits slightly above the other.
        index % 2 === 1 && 'mt-6 md:mt-0',
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-linear-to-br from-gray-200/20 via-transparent to-gray-300/10 opacity-0 transition-opacity duration-150 group-hover:opacity-100 dark:from-gray-800/20 dark:to-gray-700/10 motion-reduce:transition-none"
      />

      <div className="relative z-10 flex h-full flex-col">
        <h3 className="mb-3 text-base font-semibold leading-snug sm:mb-4 sm:text-xl">{title}</h3>

        <p className="mb-3 text-xs leading-relaxed text-gray-600 group-hover:text-gray-700 sm:mb-4 sm:text-sm dark:text-gray-200 dark:group-hover:text-white">
          {description}
        </p>

        <ul aria-label="Technologies used" className="mb-3 flex flex-wrap gap-1.5 sm:mb-4 sm:gap-2">
          {technologies.map((id) => (
            <li
              key={id}
              className="inline-flex items-center gap-1 rounded-full bg-gray-200/70 px-2 py-1 text-[10px] text-gray-700 sm:gap-1.5 sm:px-3 sm:text-xs dark:bg-gray-800/70 dark:text-gray-100"
            >
              <TechIcon id={id} className="text-xs sm:text-sm" />
              {tech[id]?.label ?? id}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap gap-1 border-t border-gray-900/10 pt-3 sm:gap-4 sm:pt-4 dark:border-white/10">
          {githubUrl && (
            <Button
              href={githubUrl}
              external
              variant="ghost"
              size="sm"
              className="whitespace-nowrap"
              icon={<TechIcon id="github" className="text-base" />}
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
              className="whitespace-nowrap"
              icon={<ExternalLink aria-hidden="true" size={14} />}
              aria-label={`${title} live demo`}
            >
              Live Demo
            </Button>
          )}
        </div>
      </div>
    </Reveal>
  )
}

export default function Projects() {
  return (
    <Section id="projects" title="Projects" subtitle="Some of my recent work">
      <div className="grid grid-cols-2 items-stretch gap-3 sm:gap-5 md:gap-6 lg:grid-cols-3 lg:gap-8">
        {projects.map((project, index) => (
          <ProjectCard key={project.title} project={project} index={index} />
        ))}
      </div>
    </Section>
  )
}
