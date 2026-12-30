import { useState } from 'react'
import { CARD_GLASS, CARD_GLASS_CLASS } from '../glass/cardGlass'
import LiquidGlass from '../glass/LiquidGlass'
import { cn } from '../../lib/cn'
import Liquid from './Liquid'

// Thicker lens than the hover cards, so a clear card still reads as a pane: the bend is the
// pane's edge now there's no fill or ring. Squircle keeps it continuous; the circle profile
// at this strength tears at the corners.
const PANE_OPTICS = { profile: 'squircle', bezel: 36, thickness: 40, ior: 1.7, magnify: 0.1 }

/**
 * Content card on the hover-card glass (`cardGlass.js`), with liquid hover/press motion. Used
 * by the Projects grid. Place it inside a `<Reveal>` so the entrance
 * and the liquid transforms live on different elements. `className` adds padding and layout.
 *
 * Fully clear: no background colour (bg-transparent beats the glass tint), no white ring
 * (rim) and no white wash (sheen). A soft shadow and a hairline outline (pencil in light mode,
 * faint white in dark) show its edge, and nothing about it is darkened.
 *
 * `onClick` makes the whole card pressable as a shortcut. Also put a real button inside it, for
 * keyboards and screen readers.
 *
 * Refraction runs only while the mouse is over the card. A backdrop filter re-renders whenever
 * anything behind it moves (the starfield canvas, scrolling), so a grid of always-on cards was
 * the site's biggest per-frame cost. At rest a clear card over a flat background looks the same.
 */
export default function GlassCard({ className, onClick, children }) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <Liquid as="article" preset="card" className="group flex h-full">
      <LiquidGlass
        {...CARD_GLASS}
        {...PANE_OPTICS}
        rim={false}
        sheen={false}
        interactive={false}
        refract={isHovered}
        onPointerEnter={(event) => event.pointerType === 'mouse' && setIsHovered(true)}
        onPointerLeave={() => setIsHovered(false)}
        onClick={onClick}
        data-cursor={onClick && 'Open'}
        className={cn(
          CARD_GLASS_CLASS,
          'flex w-full flex-col bg-transparent text-ink shadow-slate-600/20 ring-1 ring-graphite/25 dark:text-white dark:shadow-black/25 dark:ring-white/12',
          onClick && 'cursor-pointer',
          className,
        )}
      >
        {children}
      </LiquidGlass>
    </Liquid>
  )
}
