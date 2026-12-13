/** Small summary card for an action link in the Hero. */
export default function ActionPreviewCard({ icon, title, description, action, actionIcon }) {
  return (
    <div className="bg-white/80 px-5 py-4 text-left text-gray-900 dark:bg-surface/80 dark:text-white">
      <div className="flex items-center gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-gray-100 text-gray-700 dark:bg-white/10 dark:text-white">
          {icon}
        </span>
        <div className="min-w-0">
          <h3 className="font-semibold">{title}</h3>
          <p className="mt-1 break-words text-sm text-gray-600 dark:text-gray-300">{description}</p>
        </div>
      </div>
      <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-sky-700 dark:text-sky-300">
        {action}
        {actionIcon}
      </span>
    </div>
  )
}
