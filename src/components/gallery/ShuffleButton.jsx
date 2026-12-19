import { motion, useReducedMotion } from 'framer-motion'
import { Shuffle } from 'lucide-react'
import { useState } from 'react'
import Button from '../ui/Button'

const SPIN_SPRING = { type: 'spring', stiffness: 220, damping: 16 }

/**
 * Shuffles the deck without dragging; pressing it again skips to the deal. The icon takes one
 * springy turn per press.
 */
export default function ShuffleButton({ onShuffle }) {
  const shouldReduceMotion = useReducedMotion()
  const [turns, setTurns] = useState(0)

  const handleClick = () => {
    setTurns((current) => current + 1)
    onShuffle()
  }

  return (
    <Button
      size="sm"
      onClick={handleClick}
      className="items-center pointer-coarse:min-h-11"
      icon={
        <motion.span
          className="inline-flex"
          initial={false}
          animate={{ rotate: shouldReduceMotion ? 0 : turns * 360 }}
          transition={SPIN_SPRING}
        >
          <Shuffle aria-hidden="true" size={14} />
        </motion.span>
      }
    >
      Shuffle
    </Button>
  )
}
