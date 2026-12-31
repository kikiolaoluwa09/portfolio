import { cn } from '../../lib/cn'
import DeviceFrame from './DeviceFrame'
import LogoTile from './LogoTile'

const MOVE = 'transition-transform duration-500 ease-jelly motion-reduce:transition-none motion-reduce:transform-none'
// How each logo sits in the pile, and where it goes when the card is hovered or pressed.
const PILE = [
  'group-hover:-translate-x-2 group-hover:-translate-y-1 group-active:-translate-x-2',
  'group-hover:-translate-y-3 group-active:-translate-y-3',
  'group-hover:translate-y-1 group-active:translate-y-1',
  'group-hover:translate-x-2 group-hover:-translate-y-1 group-active:translate-x-2',
]

/**
 * Picture at the top of a project card: its first two screens on whole phones that spread apart on
 * hover, or a pile of its logos when it has no screens. Decorative, as the card's text and
 * preview say the same.
 *
 * @param {{ project: import('../../data/projects').Project }} props
 */
export default function ProjectCover({ project }) {
  const { screens, technologies } = project
  const [front, back] = screens

  return (
    <div
      aria-hidden="true"
      className="relative h-60 shrink-0 overflow-hidden rounded-xl bg-mist sm:h-64 lg:h-72 dark:bg-white/4"
    >
      {front ? (
        <>
          {back && (
            <div className={cn(MOVE, 'absolute top-5 left-1/2 w-24 origin-bottom translate-x-[2%] rotate-6 group-hover:translate-x-[12%] group-hover:rotate-9 group-active:translate-x-[12%] lg:w-28')}>
              <DeviceFrame screen={{ ...back, alt: '' }} />
            </div>
          )}
          <div className={cn(MOVE, 'absolute top-3.5 left-1/2 w-25 origin-bottom -translate-x-[88%] -rotate-3 group-hover:-translate-y-1 group-hover:rotate-0 group-active:-translate-y-1 lg:top-4 lg:w-30')}>
            <DeviceFrame screen={{ ...front, alt: '' }} />
          </div>
        </>
      ) : (
        <div className="flex size-full items-center justify-center -space-x-3">
          {technologies.map((id, index) => (
            <span key={id} className={cn(MOVE, PILE[index % PILE.length])}>
              <LogoTile id={id} order={index} className="text-[3.25rem]" />
            </span>
          ))}
        </div>
      )}
    </div>
  )
}
