import { memo } from 'react'
import { site } from '../../config/site'
import { galleryImages } from '../../data/gallery'
import { installStack, installSteps, installWork } from '../../data/install'
import { cn } from '../../lib/cn'
import TechIcon from '../ui/TechIcon'

const PHOTO_COUNT = 6
const SLAB_COUNT = 4
const SLAB_GAP_PX = 3
const POST_COUNT = 4

const plateClass = 'absolute inset-0 overflow-hidden rounded-[inherit] border-2 will-change-[opacity]'
const paperPlateClass = 'border-slate-400 bg-white dark:border-zinc-500 dark:bg-surface-hover'

function FontsPlate() {
  return (
    <div className={cn(plateClass, paperPlateClass, 'grid content-center justify-items-center gap-1 leading-none')}>
      <span className="font-heading text-[5.75rem] font-bold">Aa</span>
      <span className="font-hand text-[4.9rem]">Aa</span>
      <span className="text-[4.4rem] font-semibold">Aa</span>
    </div>
  )
}

function PhotosPlate() {
  return (
    <div className={cn(plateClass, paperPlateClass, 'grid grid-cols-2 grid-rows-3 gap-2.5 p-3.5')}>
      {galleryImages.slice(0, PHOTO_COUNT).map(({ src }) => (
        <img key={src} src={src} alt="" className="size-full min-h-0 rounded-xl object-cover" />
      ))}
    </div>
  )
}

function StackPlate() {
  return (
    <div
      className={cn(plateClass, 'grid grid-cols-3 place-content-center gap-x-3 gap-y-5 border-zinc-500 bg-surface p-4')}
    >
      {installStack.map((id) => (
        <span key={id} className="grid aspect-square w-14 place-items-center rounded-2xl bg-white text-3xl">
          {/* On a white tile in both themes, so it keeps the light theme's brand shades. */}
          <TechIcon id={id} className="dark:brightness-75" />
        </span>
      ))}
    </div>
  )
}

function WorkPlate() {
  return (
    <div className={cn(plateClass, paperPlateClass, 'grid content-center gap-4 p-5')}>
      {installWork.map(({ name, icon }) => (
        <span key={name} className="flex items-center gap-3 font-semibold">
          {icon ? (
            <img src={icon} alt="" className="size-12 rounded-xl" />
          ) : (
            <span className="grid size-12 place-items-center rounded-xl border border-line bg-mist font-heading text-xl dark:border-zinc-600 dark:bg-zinc-700">
              {name[0]}
            </span>
          )}
          {name}
        </span>
      ))}
    </div>
  )
}

/** The front glass; the screen under it lights once everything is installed. */
function GlassPlate({ ref }) {
  return (
    <div
      className={cn(
        plateClass,
        'border-white bg-linear-to-br from-white/65 via-white/10 to-white/30 ring-1 ring-slate-400 dark:border-white/75 dark:from-white/35 dark:via-white/5 dark:to-white/15 dark:ring-zinc-500',
      )}
    >
      <div
        ref={ref}
        className="absolute inset-1.5 grid place-content-center gap-1 rounded-[2rem] bg-paper p-3 text-center opacity-0 will-change-[opacity] dark:bg-canvas"
      >
        <span className="font-heading text-2xl leading-tight font-bold">Hi, I’m {site.brand}</span>
        <span className="font-hand text-lg text-ink-muted dark:text-gray-300">Mobile engineer</span>
      </div>
    </div>
  )
}

const plates = { fonts: FontsPlate, photos: PhotosPlate, stack: StackPlate, work: WorkPlate, glass: GlassPlate }

/**
 * An exploded phone, one layer per install step. `phoneMotion.js` moves it: every layer is an outline
 * (first child) that its solid plate (last child) replaces. Memoised because the loader re-renders on
 * every percent and the phone's contents never change.
 *
 * @param {{ ref: import('react').Ref<HTMLDivElement>, screenRef: import('react').Ref<HTMLDivElement> }} props
 */
const PhoneRig = memo(function PhoneRig({ ref, screenRef }) {
  return (
    <div
      ref={ref}
      className="relative z-2 h-117.5 w-57.5 shrink-0 will-change-transform transform-3d *:absolute *:rounded-[2.4rem]"
    >
      <div
        className="-inset-15 bg-radial from-slate-900/30 to-transparent to-70% dark:from-white/10"
        style={{ transform: 'translateZ(-70px)' }}
      />
      {/* A few stacked sheets read as the phone's thickness. */}
      {Array.from({ length: SLAB_COUNT }, (_, i) => (
        <div
          key={i}
          className="inset-0 border-2 border-zinc-400 bg-surface-hover"
          style={{ transform: `translateZ(${(i - 1) * SLAB_GAP_PX}px)` }}
        />
      ))}
      {installSteps.map(({ id }) => {
        const Plate = plates[id]
        return (
          <div key={id} data-layer className="inset-0 will-change-transform">
            <div className="absolute inset-0 rounded-[inherit] border-2 border-dashed border-slate-400 bg-slate-400/10 will-change-[opacity] dark:border-zinc-500 dark:bg-white/4" />
            <Plate ref={id === 'glass' ? screenRef : undefined} />
          </div>
        )
      })}
      {Array.from({ length: POST_COUNT }, (_, i) => (
        <div
          key={i}
          data-post
          className="top-0 left-0 h-0 w-25 origin-top-left border-t-2 border-dashed border-slate-400 dark:border-zinc-500"
        />
      ))}
    </div>
  )
})

export default PhoneRig
