/** The Requestly logo mark, from requestly.com; icon packs don't have it. */
export default function RequestlyIcon({ className }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 28.45 28.45" width="1em" height="1em" className={className}>
      <defs>
        <linearGradient id="requestly-body" x1="6.7" y1="-2.68" x2="23.49" y2="34.26" gradientUnits="userSpaceOnUse">
          <stop stopColor="#1EA0FF" />
          <stop offset="1" stopColor="#004EEB" />
        </linearGradient>
        <linearGradient id="requestly-fold" x1="21.15" y1="17.48" x2="9.37" y2="14.41" gradientUnits="userSpaceOnUse">
          <stop stopColor="#1EA0FF" />
          <stop offset="1" stopColor="#004EEB" />
        </linearGradient>
        <linearGradient id="requestly-arrow" x1="4.68" y1="8.87" x2="26.16" y2="11.61" gradientUnits="userSpaceOnUse">
          <stop stopColor="#1EA0FF" />
          <stop offset="1" stopColor="#004EEB" />
        </linearGradient>
      </defs>
      <path
        fill="url(#requestly-body)"
        d="M14.19 27.84V21.3C11.94 21.34 9.47 21.16 6.91 20.63L6.9 20.62V24.52C6.9 25.29 6.99 25.92 7.15 26.4C7.32 26.88 7.56 27.25 7.87 27.52C8.2 27.79 8.61 27.97 9.08 28.06C9.58 28.18 10.16 28.24 10.8 28.24C11.44 28.24 12.08 28.2 12.73 28.11C13.4 28.02 13.89 27.93 14.19 27.84Z"
      />
      <path
        fill="url(#requestly-body)"
        d="M14.19 19.22H14.5C17.37 19.16 20.5 18.73 23.17 17.51C24.39 16.79 25.45 15.78 26.35 14.46C27.24 13.14 27.69 11.56 27.69 9.7C27.69 6.74 26.71 4.39 24.76 2.65C22.8 0.91 19.89 0.05 16.04 0.05C14.61 0.05 13.27 0.14 12.01 0.32C10.76 0.47 9.65 0.72 8.7 1.08C8.14 1.29 7.7 1.57 7.36 1.93C7.06 2.26 6.9 2.74 6.9 3.37V10.9C8.19 11.09 13.06 11.52 14.15 11.47V6.51C14.46 6.45 14.74 6.41 14.99 6.38C15.24 6.35 15.58 6.33 16 6.33C17.48 6.33 18.55 6.63 19.22 7.23C19.92 7.8 20.27 8.65 20.27 9.79C20.27 10.93 19.96 11.79 19.35 12.39C18.73 12.96 17.9 13.25 16.83 13.25H14.15Z"
      />
      <path
        fill="url(#requestly-body)"
        d="M19.94 25.28L17.51 21.1C20.66 20.75 23.16 20.05 24.55 19.49C25.08 20.23 25.61 20.95 26.14 21.64C27.12 22.93 27.89 24.1 28.44 25.14C28.17 26.19 27.65 27 26.89 27.57C26.17 28.11 25.34 28.38 24.42 28.38C23.81 28.38 23.28 28.3 22.83 28.15C22.38 28 21.99 27.79 21.65 27.52C21.32 27.25 21.01 26.93 20.73 26.54C20.45 26.15 20.19 25.73 19.94 25.28Z"
      />
      <path
        fill="url(#requestly-fold)"
        d="M0.11 15.6C0.11 15.67 0.14 15.75 0.19 15.8L3.43 19.44C3.62 19.64 3.96 19.53 3.99 19.25L4.07 18.49C4.09 18.3 4.26 18.17 4.44 18.2L6.9 18.63C8.42 18.89 11.14 19.26 14.26 19.22V16.39Z"
      />
      <path
        fill="url(#requestly-arrow)"
        d="M14.26 16.39L0.11 15.6C0.11 15.52 0.14 15.44 0.2 15.38L4.23 10.93C4.44 10.71 4.82 10.87 4.78 11.18L4.68 12.25C4.66 12.42 4.79 12.58 4.97 12.6L6.9 12.79C7.6 12.89 10.07 13.06 14.26 13.25Z"
      />
    </svg>
  )
}
