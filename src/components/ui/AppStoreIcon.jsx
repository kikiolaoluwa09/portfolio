import { SiAppstore } from 'react-icons/si'

/** The App Store logo as its app icon, white on blue; icon packs only have the bare letter. */
export default function AppStoreIcon({ className }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="1em" height="1em" className={className}>
      <rect width="24" height="24" rx="5.6" fill="#1A84F7" />
      <SiAppstore x="4" y="4" size="16" color="#fff" />
    </svg>
  )
}
