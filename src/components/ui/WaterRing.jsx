/**
 * One ring spreading out from its (`relative`) parent to mark that something just happened. It
 * plays on mount, so give it a new `key` for each event. Takes the parent's text colour.
 */
export default function WaterRing() {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 rounded-full border-2 border-current opacity-0 motion-safe:animate-water-ring-once"
    />
  )
}
