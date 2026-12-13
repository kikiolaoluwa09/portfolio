import { ArrowUpRight, BadgeCheck, CalendarDays, MapPin } from 'lucide-react'
import ProfileAvatar from './ProfileAvatar'
import ProfileBanner from './ProfileBanner'

/**
 * Replica of X's profile header (3:1 banner, overlapping avatar, profile pill, bio, counts).
 * @param {{ profile: import('../../data/social').SocialProfile }} props
 */
export default function XHeader({ profile }) {
  return (
    <div className="bg-white/80 text-left text-x-ink dark:bg-black/80 dark:text-x-light">
      <ProfileBanner src={profile.banner} className="aspect-3/1" />

      <div className="px-4 pb-4">
        <div className="flex items-start justify-between">
          <ProfileAvatar
            src={profile.avatar}
            name={profile.name}
            className="-mt-10 size-20 ring-4 ring-white dark:ring-black"
          />
          {/* Visual only: the whole card is the link to the profile. */}
          <span className="mt-3 inline-flex items-center gap-1 rounded-full bg-x-ink px-4 py-1.5 text-sm font-bold text-white transition-colors duration-150 group-hover:bg-black dark:bg-x-light dark:text-x-ink dark:group-hover:bg-white">
            Go to X
            <ArrowUpRight aria-hidden="true" size={15} />
          </span>
        </div>

        <div className="mt-2 flex items-center gap-1">
          <p className="text-lg leading-tight font-extrabold">{profile.name}</p>
          {profile.verified && (
            <BadgeCheck aria-hidden="true" size={18} className="shrink-0 fill-sky-500 text-white dark:text-black" />
          )}
        </div>
        <p className="text-sm text-x-muted">{profile.handle}</p>
        <p className="mt-2.5 text-sm leading-snug">{profile.headline}</p>

        {(profile.location || profile.joined) && (
          <div className="mt-2.5 flex flex-wrap gap-x-3 gap-y-1 text-sm text-x-muted">
            {profile.location && (
              <span className="flex items-center gap-1">
                <MapPin aria-hidden="true" size={15} />
                {profile.location}
              </span>
            )}
            {profile.joined && (
              <span className="flex items-center gap-1">
                <CalendarDays aria-hidden="true" size={15} />
                {profile.joined}
              </span>
            )}
          </div>
        )}
        {profile.stats.length > 0 && (
          <p className="mt-2.5 flex gap-4 text-sm text-x-muted">
            {profile.stats.map((stat) => (
              <span key={stat.label}>
                <span className="font-bold text-x-ink dark:text-x-light">{stat.value}</span> {stat.label}
              </span>
            ))}
          </p>
        )}
      </div>
    </div>
  )
}
