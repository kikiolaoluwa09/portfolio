import LiquidLetters from '../ui/LiquidLetters'

/**
 * Giant brand name behind the footer. Its letters rise in like water, bob on a slow swell and
 * swell near the cursor (`LiquidLetters`). It clips itself at the footer's bottom edge, so the footer
 * doesn't have to and its hover card can rise out of the top. It's decorative and has no pointer events, so the
 * letters listen on its parent, the footer.
 */
export default function BrandWatermark({ text }) {
  return (
    <LiquidLetters
      as="div"
      text={text}
      className="pointer-events-none absolute inset-x-0 bottom-0 z-0 translate-y-[28%] [clip-path:inset(-20%_0_28%_0)] select-none whitespace-nowrap text-center font-heading text-[clamp(6rem,38vw,40rem)] font-bold leading-[0.8] tracking-[-0.08em] text-accent/10 dark:text-white/[0.08]"
    />
  )
}
