import linkedinAvatar from '../assets/social/linkedin-avatar.jpg'
import linkedinBanner from '../assets/social/linkedin-banner.jpg'
import xBanner from '../assets/social/x-banner.jpg'
import { site } from '../config/site'

const xHandle = site.social.x.replace(/\/+$/, '').split('/').pop()

/**
 * @typedef {object} SocialProfile
 * @property {string | null} banner     header image URL (null shows a gradient)
 * @property {string | null} avatar     profile photo URL (null shows an initial)
 * @property {string} name
 * @property {string} headline          LinkedIn headline / X bio
 * @property {string} [location]
 * @property {boolean} [verified]
 * @property {string} [education]       LinkedIn only
 * @property {string} [handle]          X only, including the @
 * @property {string} [joined]          X only, e.g. 'Joined March 2019'
 * @property {{ value: string, label: string }[]} stats
 */

/** Content for the Hero's LinkedIn / X hover previews. Update when the profiles change. */
export const socialPreviews = {
  /** @type {SocialProfile} */
  linkedin: {
    banner: linkedinBanner,
    avatar: linkedinAvatar,
    name: 'Kikiolaoluwa (Kuks) Adeniran',
    headline: 'Mobile Engineer | Computer Science | Ex-Kuda',
    location: 'Lagos State, Nigeria',
    verified: true,
    education: 'Landmark University',
    stats: [], // e.g. [{ value: '500+', label: 'connections' }]
  },
  /** @type {SocialProfile} */
  x: {
    // Local copy of the X header (assets/social/x-banner.jpg): replace it when the header changes.
    banner: xBanner,
    // unavatar.io resolves the current X avatar from the handle alone, so it stays up to date.
    avatar: `https://unavatar.io/x/${xHandle}?fallback=false`,
    name: site.name,
    handle: `@${xHandle}`,
    headline: 'Mobile Engineer, i build cool things for fun.', // TODO: your X bio
    location: '',
    joined: '', // e.g. 'Joined March 2019'
    verified: false,
    stats: [], // e.g. [{ value: '120', label: 'Following' }, { value: '300', label: 'Followers' }]
  },
}
