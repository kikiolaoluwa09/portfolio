import { memo } from 'react'
import { installTiles } from '../../data/install'
import { tech as registry } from '../../data/tech'
import TechIcon from '../ui/TechIcon'

/**
 * The icons circling the phone; `phoneMotion.js` moves them. Memoised because the loader re-renders
 * on every percent and these never change.
 */
const IconRing = memo(function IconRing() {
  return installTiles.map(({ tech, icon }) => (
    <span
      key={tech ?? icon}
      data-tile
      className="absolute grid size-14 place-items-center overflow-hidden rounded-2xl bg-white text-3xl opacity-0 shadow-md shadow-slate-600/20 will-change-transform dark:bg-surface-hover dark:shadow-none"
    >
      {icon ? <img src={icon} alt="" className="size-full" /> : <TechIcon id={tech} className={registry[tech].isAppIcon ? 'text-[3.5rem]' : undefined} />}
    </span>
  ))
})

export default IconRing
