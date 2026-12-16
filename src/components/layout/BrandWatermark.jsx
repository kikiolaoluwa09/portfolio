import LiquidLetters from '../ui/LiquidLetters'

/**
 * Giant brand name behind the footer. Its letters rise in like water, bob on a slow swell and
 * swell near the cursor (`LiquidLetters`). It's decorative and has no pointer events, so the
 * letters listen on its parent, the footer.
 */
export default function BrandWatermark({ text }) {
  return (
    <LiquidLetters
      as="div"
      text={text}
      className="pointer-events-none absolute inset-x-0 bottom-0 z-0 translate-y-[28%] select-none whitespace-nowrap text-center font-heading text-[clamp(6rem,38vw,40rem)] font-bold leading-[0.8] tracking-[-0.08em] text-gray-900/[0.07] dark:text-white/[0.08]"
    />
  )
}
