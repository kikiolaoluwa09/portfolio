/** The Google Play logo in its own four colours; icon packs only have it in one. */
export default function PlayStoreIcon({ className }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="1em" height="1em" className={className}>
      <path fill="#4285F4" d="M1.337.924a1.486 1.486 0 0 0-.112.568v21.017c0 .217.045.419.124.6l11.155-11.087z" />
      <path fill="#EA4335" d="m13.544 10.989 3.258-3.238L3.45.195a1.466 1.466 0 0 0-.946-.179z" />
      <path fill="#34A853" d="m13.544 13.056-11 10.933c.298.036.612-.016.906-.183l13.324-7.54z" />
      <path fill="#FBBC04" d="m22.018 13.298-3.919 2.218-3.515-3.493 3.543-3.521 3.891 2.202a1.49 1.49 0 0 1 0 2.594z" />
    </svg>
  )
}
