import { motion, useReducedMotion } from 'framer-motion'
import { splitWords } from '../../lib/textParts'
import LogoText from './LogoText'
import LogoWord from './LogoWord'

const WORD_SPRING = { type: 'spring', stiffness: 190, damping: 21 }
const WORD_STAGGER_S = 0.05
const wordVariants = {
  hidden: { opacity: 0, y: '0.5em', rotate: 2 },
  shown: { opacity: 1, y: '0em', rotate: 0, transition: WORD_SPRING },
}

/**
 * A line of text whose words rise into place one after another: when scrolled into view, or when
 * `play` turns true if it is given. Reduced motion shows plain text.
 *
 * @param {{ text: string | import('../../data/logos').TextPart[], play?: boolean, delay?: number }} props
 *   `delay` is in seconds
 */
export default function RisingWords({ text, play, delay = 0 }) {
  const shouldReduceMotion = useReducedMotion()
  if (shouldReduceMotion) return <LogoText text={text} />

  const listVariants = {
    hidden: {},
    shown: { transition: { delayChildren: delay, staggerChildren: WORD_STAGGER_S } },
  }
  const trigger =
    play === undefined
      ? { whileInView: 'shown', viewport: { once: true, amount: 0.5 } }
      : { animate: play ? 'shown' : 'hidden' }

  return (
    <motion.span variants={listVariants} initial="hidden" {...trigger}>
      {splitWords(text).map(({ word, logos }, index) => (
        // The space sits outside the moving box, so lines still wrap and copy as normal text.
        <span key={`${word}-${index}`}>
          {index > 0 && ' '}
          <motion.span variants={wordVariants} className="inline-block origin-bottom-left">
            <LogoWord word={word} logos={logos} />
          </motion.span>
        </span>
      ))}
    </motion.span>
  )
}
