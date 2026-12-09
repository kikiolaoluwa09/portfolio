/** Theme-aware SVG illustration representing responsive web engineering. */
export function WebIllustration({ className = '' }) {
  return (
    <svg
      viewBox="0 0 360 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* Ambient glow */}
      <circle cx="180" cy="92" r="76" className="fill-sky-500/10 dark:fill-sky-400/10" />

      {/* Browser window */}
      <rect
        x="38"
        y="22"
        width="244"
        height="136"
        rx="14"
        className="fill-white stroke-gray-200 dark:fill-zinc-900 dark:stroke-zinc-700/80"
        strokeWidth="1.5"
      />

      {/* Browser top bar */}
      <path
        d="M38 36C38 28.268 44.268 22 52 22H268C275.732 22 282 28.268 282 36V48H38V36Z"
        className="fill-gray-100 dark:fill-zinc-800/90"
      />
      <circle cx="54" cy="35" r="3.5" className="fill-rose-400/80" />
      <circle cx="66" cy="35" r="3.5" className="fill-amber-400/80" />
      <circle cx="78" cy="35" r="3.5" className="fill-emerald-400/80" />
      <rect x="96" y="30" width="110" height="10" rx="5" className="fill-gray-200/90 dark:fill-zinc-700" />

      {/* Sidebar */}
      <rect x="50" y="60" width="46" height="84" rx="8" className="fill-gray-100 dark:fill-zinc-800/70" />
      <rect x="57" y="70" width="32" height="6" rx="3" className="fill-sky-500/60 dark:fill-sky-400/60" />
      <rect x="57" y="84" width="26" height="5" rx="2.5" className="fill-gray-300 dark:fill-zinc-600" />
      <rect x="57" y="95" width="30" height="5" rx="2.5" className="fill-gray-300 dark:fill-zinc-600" />
      <rect x="57" y="106" width="22" height="5" rx="2.5" className="fill-gray-300 dark:fill-zinc-600" />

      {/* Main hero block */}
      <rect
        x="106"
        y="60"
        width="162"
        height="42"
        rx="8"
        className="fill-sky-50 stroke-sky-200/80 dark:fill-sky-950/40 dark:stroke-sky-500/30"
        strokeWidth="1.2"
      />
      <rect x="118" y="71" width="76" height="7" rx="3.5" className="fill-sky-500/75 dark:fill-sky-400/80" />
      <rect x="118" y="84" width="112" height="5" rx="2.5" className="fill-sky-900/20 dark:fill-sky-100/25" />

      {/* Bottom cards */}
      <rect x="106" y="110" width="76" height="34" rx="7" className="fill-gray-100 dark:fill-zinc-800/80" />
      <rect x="115" y="120" width="40" height="5" rx="2.5" className="fill-gray-400/70 dark:fill-zinc-500" />
      <rect x="115" y="130" width="54" height="4" rx="2" className="fill-gray-300 dark:fill-zinc-600" />

      <rect x="192" y="110" width="76" height="34" rx="7" className="fill-gray-100 dark:fill-zinc-800/80" />
      <rect x="201" y="120" width="36" height="5" rx="2.5" className="fill-cyan-500/70 dark:fill-cyan-400/70" />
      <rect x="201" y="130" width="52" height="4" rx="2" className="fill-gray-300 dark:fill-zinc-600" />

      {/* Floating code badge */}
      <rect
        x="246"
        y="86"
        width="76"
        height="50"
        rx="10"
        className="fill-white stroke-sky-300/80 dark:fill-zinc-900 dark:stroke-sky-400/40"
        strokeWidth="1.5"
      />
      <path
        d="M268 105L260 111L268 117M298 105L306 111L298 117M287 102L279 120"
        className="stroke-sky-600 dark:stroke-sky-400"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

/** Theme-aware SVG illustration representing cross-platform mobile apps. */
export function MobileIllustration({ className = '' }) {
  return (
    <svg
      viewBox="0 0 360 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* Ambient glow */}
      <circle cx="180" cy="92" r="76" className="fill-emerald-500/10 dark:fill-emerald-400/10" />

      {/* Back secondary card */}
      <rect
        x="62"
        y="46"
        width="104"
        height="94"
        rx="12"
        className="fill-white/90 stroke-gray-200 dark:fill-zinc-900/90 dark:stroke-zinc-700/80"
        strokeWidth="1.5"
      />
      <rect x="76" y="62" width="46" height="6" rx="3" className="fill-emerald-500/70 dark:fill-emerald-400/70" />
      <rect x="76" y="76" width="74" height="22" rx="6" className="fill-gray-100 dark:fill-zinc-800" />
      <rect x="76" y="106" width="58" height="5" rx="2.5" className="fill-gray-300 dark:fill-zinc-600" />
      <rect x="76" y="117" width="42" height="5" rx="2.5" className="fill-gray-300 dark:fill-zinc-600" />

      {/* Main phone frame */}
      <rect
        x="136"
        y="16"
        width="92"
        height="148"
        rx="18"
        className="fill-white stroke-gray-300 dark:fill-zinc-900 dark:stroke-zinc-600"
        strokeWidth="2"
      />
      {/* Dynamic island / notch */}
      <rect x="167" y="24" width="30" height="5" rx="2.5" className="fill-gray-300 dark:fill-zinc-700" />

      {/* Phone screen content */}
      <rect
        x="146"
        y="36"
        width="72"
        height="42"
        rx="9"
        className="fill-emerald-50 stroke-emerald-200/80 dark:fill-emerald-950/40 dark:stroke-emerald-500/30"
        strokeWidth="1.2"
      />
      <circle cx="161" cy="57" r="8" className="fill-emerald-500/75 dark:fill-emerald-400/80" />
      <rect x="175" y="51" width="32" height="5" rx="2.5" className="fill-emerald-900/30 dark:fill-emerald-100/35" />
      <rect x="175" y="60" width="22" height="4" rx="2" className="fill-emerald-900/20 dark:fill-emerald-100/20" />

      <rect x="146" y="86" width="33" height="32" rx="7" className="fill-gray-100 dark:fill-zinc-800" />
      <rect x="153" y="95" width="19" height="5" rx="2.5" className="fill-teal-500/70 dark:fill-teal-400/70" />
      <rect x="153" y="105" width="15" height="4" rx="2" className="fill-gray-300 dark:fill-zinc-600" />

      <rect x="185" y="86" width="33" height="32" rx="7" className="fill-gray-100 dark:fill-zinc-800" />
      <rect x="192" y="95" width="19" height="5" rx="2.5" className="fill-emerald-500/70 dark:fill-emerald-400/70" />
      <rect x="192" y="105" width="15" height="4" rx="2" className="fill-gray-300 dark:fill-zinc-600" />

      {/* Bottom tab bar */}
      <rect x="146" y="126" width="72" height="22" rx="8" className="fill-gray-100 dark:fill-zinc-800/90" />
      <circle cx="162" cy="137" r="3" className="fill-emerald-500 dark:fill-emerald-400" />
      <circle cx="182" cy="137" r="3" className="fill-gray-300 dark:fill-zinc-600" />
      <circle cx="202" cy="137" r="3" className="fill-gray-300 dark:fill-zinc-600" />

      {/* Floating notification card */}
      <rect
        x="212"
        y="62"
        width="88"
        height="46"
        rx="10"
        className="fill-white stroke-emerald-300/80 dark:fill-zinc-900 dark:stroke-emerald-400/40"
        strokeWidth="1.5"
      />
      <circle cx="228" cy="85" r="7" className="fill-emerald-500/20 dark:fill-emerald-400/20" />
      <path
        d="M225 85L227.5 87.5L232 82.5"
        className="stroke-emerald-600 dark:stroke-emerald-400"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="241" y="78" width="46" height="5" rx="2.5" className="fill-gray-700/70 dark:fill-zinc-200/80" />
      <rect x="241" y="88" width="32" height="4" rx="2" className="fill-gray-400/70 dark:fill-zinc-500" />
    </svg>
  )
}
