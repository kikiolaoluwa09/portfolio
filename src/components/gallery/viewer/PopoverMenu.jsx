import { motion, useReducedMotion } from 'framer-motion'
import { IoCheckmark } from 'react-icons/io5'
import { cn } from '../../../lib/cn'
import { CARD_GLASS_CLASS } from '../../glass/cardGlass'
import LiquidGlass from '../../glass/LiquidGlass'
import { usePanelFocus } from './usePanelFocus'
import { panelTintClass, SCREEN_GLASS } from './viewerStyles'

// iOS menus swell out of the button that opened them, and shrink back into it faster.
const MENU_SPRING = { type: 'spring', stiffness: 460, damping: 30 }
const MENU_HIDDEN = { opacity: 0, scale: 0.4 }
const MENU_EXIT = { opacity: 0, scale: 0.6, transition: { duration: 0.14, ease: [0.4, 0, 1, 1] } }
const MENU_RADIUS_PX = 22

const STEPS = { ArrowDown: 1, ArrowUp: -1 }

/**
 * iOS-style glass menu. Focus moves into it, the up and down arrows walk its items, and a press
 * anywhere else on the screen closes it. Render inside `AnimatePresence`.
 *
 * @param {{ id: string, label: string, className: string, onClose: () => void,
 *   children: import('react').ReactNode }} props `className` places it beside its button and sets
 *   the corner it grows from (`origin-*`)
 */
export default function PopoverMenu({ id, label, className, onClose, children }) {
  const shouldReduceMotion = useReducedMotion()
  const menuRef = usePanelFocus()

  const handleKeyDown = (event) => {
    const step = STEPS[event.key]
    if (!step) return
    event.preventDefault()
    const items = [...menuRef.current.querySelectorAll('button:not([disabled])')]
    items[(items.indexOf(document.activeElement) + step + items.length) % items.length]?.focus()
  }

  return (
    <>
      <div aria-hidden="true" onClick={onClose} className="absolute inset-0 z-30" />
      <motion.div
        ref={menuRef}
        id={id}
        role="menu"
        aria-label={label}
        onKeyDown={handleKeyDown}
        initial={shouldReduceMotion ? false : MENU_HIDDEN}
        animate={{ opacity: 1, scale: 1 }}
        exit={shouldReduceMotion ? { opacity: 0, transition: { duration: 0 } } : MENU_EXIT}
        transition={MENU_SPRING}
        className={cn('absolute z-40 w-64', className)}
      >
        <LiquidGlass
          {...SCREEN_GLASS}
          radius={MENU_RADIUS_PX}
          className={cn('p-2 text-gray-900 dark:text-white', CARD_GLASS_CLASS)}
        >
          <span aria-hidden="true" className={panelTintClass} />
          <div className="relative z-10">{children}</div>
        </LiquidGlass>
      </motion.div>
    </>
  )
}

/**
 * A row of a `PopoverMenu`. Passing `isChecked` makes it one of a set of choices, with room for a
 * tick in front.
 *
 * @param {{ icon: import('react').ReactNode, isChecked?: boolean, isDestructive?: boolean,
 *   disabled?: boolean, onSelect: () => void, children: import('react').ReactNode }} props
 */
export function MenuItem({ icon, isChecked, isDestructive = false, disabled = false, onSelect, children }) {
  const isChoice = isChecked !== undefined

  return (
    <button
      type="button"
      role={isChoice ? 'menuitemradio' : 'menuitem'}
      aria-checked={isChecked}
      disabled={disabled}
      onClick={onSelect}
      className={cn(
        'flex min-h-13 w-full cursor-pointer items-center gap-3 rounded-[calc(var(--spacing)*5)] px-3 text-left text-base transition-colors duration-150 outline-none hover:bg-gray-900/8 focus-visible:bg-gray-900/8 active:bg-gray-900/15 disabled:pointer-events-none disabled:opacity-35 dark:hover:bg-white/10 dark:focus-visible:bg-white/10 dark:active:bg-white/20',
        isDestructive && 'text-red-700 dark:text-red-400',
      )}
    >
      {isChoice && (
        <span className="flex w-4 shrink-0 justify-center">
          {isChecked && <IoCheckmark aria-hidden="true" className="size-4.5 shrink-0" />}
        </span>
      )}
      <span className="flex size-6 shrink-0 items-center justify-center">{icon}</span>
      {children}
    </button>
  )
}
