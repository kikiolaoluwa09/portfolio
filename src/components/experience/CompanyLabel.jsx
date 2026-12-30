import { appLogos } from '../../data/logos'

/**
 * Who a role was for and when, beside it on wide screens and above it on phones.
 * @param {{ role: import('../../data/experience').Role }} props
 */
export default function CompanyLabel({ role }) {
  const { company, logo, place, period, isCurrent } = role

  return (
    <div className="flex items-center gap-3 md:flex-row-reverse md:items-start md:text-right">
      <span
        aria-hidden="true"
        className="grid size-11 shrink-0 -rotate-4 place-items-center overflow-hidden rounded-xl bg-white shadow-md shadow-slate-600/15 transition-transform duration-300 ease-jelly group-hover/role:rotate-0 group-hover/role:scale-108 motion-reduce:transition-none motion-reduce:transform-none dark:bg-surface-hover dark:shadow-none"
      >
        {logo ? (
          <img src={appLogos[logo]} alt="" className="size-full object-cover" />
        ) : (
          <span className="font-heading text-xl font-semibold text-accent dark:text-white">{company[0]}</span>
        )}
      </span>
      <div className="min-w-0 text-sm leading-relaxed">
        <p className="text-base leading-snug font-semibold text-balance text-ink dark:text-white">{company}</p>
        <p className="text-ink-muted dark:text-gray-300">
          {period}
          {place && <span className="md:block"><span className="md:hidden">, </span>{place}</span>}
        </p>
        {isCurrent && (
          <p className="mt-1 inline-flex items-center gap-1.5 font-medium text-accent dark:text-sky-300">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
            Working here now
          </p>
        )}
      </div>
    </div>
  )
}
