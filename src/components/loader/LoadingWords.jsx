import { cn } from '../../lib/cn'

const WORDS = ['LOADING', 'EXPERIENCE']
const LETTER_COUNT = WORDS.join('').length
// Once everything is lit, a wobble runs through the letters from left to right.
const WOBBLE_STAGGER_MS = 35

/** Every other letter lights first, then the gaps between them fill in. */
const litRank = (index) =>
  index % 2 === 0 ? index / 2 : Math.ceil(LETTER_COUNT / 2) + (index - 1) / 2

/**
 * Giant staggered "LOADING EXPERIENCE" whose letters light up with progress. The boot loader in
 * index.html draws the same words, unlit, in the same place: change them together.
 *
 * @param {{ progress: number, isComplete: boolean }} props `progress` is 0..1
 */
export default function LoadingWords({ progress, isComplete }) {
  const litCount = Math.round(progress * LETTER_COUNT)

  return (
    <div
      aria-hidden="true"
      className="text-[min(11.5vw,20svh,10rem)] leading-[0.95] font-extrabold tracking-tighter whitespace-nowrap text-ink select-none dark:text-loader-lit"
    >
      {WORDS.map((word, wordIndex) => {
        const firstIndex = WORDS.slice(0, wordIndex).join('').length
        return (
          <div key={word} className={cn(wordIndex > 0 && 'pl-[1em]')}>
            {[...word].map((letter, letterIndex) => {
              const index = firstIndex + letterIndex
              return (
                <span
                  key={index}
                  style={{ animationDelay: `${index * WOBBLE_STAGGER_MS}ms` }}
                  className={cn(
                    'inline-block origin-bottom transition-opacity duration-300 ease-out motion-reduce:transition-none',
                    litRank(index) < litCount ? 'opacity-100' : 'opacity-15',
                    isComplete && 'motion-safe:animate-jelly',
                  )}
                >
                  {letter}
                </span>
              )
            })}
          </div>
        )
      })}
    </div>
  )
}
