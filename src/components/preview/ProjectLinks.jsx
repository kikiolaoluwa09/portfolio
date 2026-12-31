import { ExternalLink } from 'lucide-react'
import Button from '../ui/Button'
import TechIcon from '../ui/TechIcon'

const linkClass = 'items-center whitespace-nowrap pointer-coarse:min-h-11'

/**
 * A project's code and live links, on its card and in its preview.
 *
 * @param {{ project: import('../../data/projects').Project, variant?: 'ghost' | 'surface' }} props
 */
export default function ProjectLinks({ project, variant = 'ghost' }) {
  const { title, githubUrl, liveLinks = [] } = project

  return (
    <>
      {githubUrl && (
        <Button
          href={githubUrl}
          external
          variant={variant}
          size="sm"
          className={linkClass}
          icon={<TechIcon id="github" className="text-base" />}
          aria-label={`Code: ${title} on GitHub`}
        >
          Code
        </Button>
      )}
      {liveLinks.map(({ url, label, logo }) => (
        <Button
          key={url}
          href={url}
          external
          variant={variant}
          size="sm"
          className={linkClass}
          icon={logo ? <TechIcon id={logo} className="text-base" /> : <ExternalLink aria-hidden="true" size={14} />}
          aria-label={`${label}: ${title}`}
        >
          {label}
        </Button>
      ))}
    </>
  )
}
