import { ArrowUpRight, GraduationCap, ShieldCheck } from 'lucide-react'
import { cn } from '../../lib/cn'
import { GLASS_TINT_CLASS } from '../glass/cardGlass'
import ProfileAvatar from './ProfileAvatar'
import ProfileBanner from './ProfileBanner'

/**
 * Replica of LinkedIn's profile top card (4:1 banner, overlapping photo, headline, school).
 * @param {{ profile: import('../../data/social').SocialProfile }} props
 */
export default function LinkedInHeader({ profile }) {
  return (
    <div className={cn('text-left text-[#191919] dark:text-white', GLASS_TINT_CLASS)}>
      <ProfileBanner src={profile.banner} className="aspect-4/1" />

      <div className="px-4 pb-4">
        <ProfileAvatar
          src={profile.avatar}
          name={profile.name}
          className="-mt-11 size-22 ring-4 ring-white dark:ring-white/30"
        />

        <div className="mt-2 flex items-center gap-1.5">
          <p className="text-lg leading-tight font-semibold">{profile.name}</p>
          {profile.verified && (
            <ShieldCheck aria-hidden="true" size={16} className="shrink-0 text-gray-500 dark:text-gray-400" />
          )}
        </div>
        <p className="mt-0.5 text-sm leading-snug">{profile.headline}</p>

        {profile.education && (
          <p className="mt-2 flex items-center gap-1.5 text-xs font-semibold">
            <GraduationCap aria-hidden="true" size={14} className="shrink-0 text-gray-500 dark:text-gray-400" />
            {profile.education}
          </p>
        )}
        {profile.location && (
          <p className="mt-1.5 text-xs text-gray-600 dark:text-gray-200">
            {profile.location} ·{' '}
            <span className="font-semibold text-linkedin dark:text-sky-400">Contact info</span>
          </p>
        )}
        {profile.stats.length > 0 && (
          <p className="mt-1 text-xs font-semibold text-linkedin dark:text-sky-400">
            {profile.stats.map((stat) => `${stat.value} ${stat.label}`).join(' · ')}
          </p>
        )}

        {/* Visual only: the whole card is the link to the profile. */}
        <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-linkedin px-4 py-1.5 text-xs font-semibold text-white transition-colors duration-150 group-hover:bg-linkedin-hover dark:bg-sky-400 dark:text-linkedin-surface dark:group-hover:bg-sky-300">
          Go to LinkedIn
          <ArrowUpRight aria-hidden="true" size={14} />
        </span>
      </div>
    </div>
  )
}
