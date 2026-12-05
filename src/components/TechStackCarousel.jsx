const TechStackCarousel = ({ items, darkMode = true }) => {
  const renderItems = (duplicate = false) =>
    items.map(({ label, Icon, color }) => (
      <div
        key={`${label}-${duplicate ? 'duplicate' : 'original'}`}
        className={`inline-flex shrink-0 items-center gap-2 rounded-lg border px-3 py-2 ${
          darkMode
            ? 'border-gray-800/50 bg-[#18181B] text-gray-100'
            : 'border-gray-200/60 bg-white/70 text-gray-700'
        }`}
        role={duplicate ? undefined : 'listitem'}
      >
        <Icon
          className="shrink-0 text-[18px]"
          style={{ color: label === 'GitHub' && darkMode ? '#F0F6FC' : color }}
          aria-hidden="true"
        />
        <span className="text-xs font-medium sm:text-sm">{label}</span>
      </div>
    ))

  return (
    <div
      aria-label="Technology stack"
      aria-roledescription="carousel"
      className="tech-carousel relative w-full overflow-hidden py-3"
      role="region"
      tabIndex={0}
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-linear-to-r sm:w-16 ${
          darkMode ? 'from-[#111113] to-transparent' : 'from-white to-transparent'
        }`}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-linear-to-l sm:w-16 ${
          darkMode ? 'from-[#111113] to-transparent' : 'from-white to-transparent'
        }`}
      />

      <div className="tech-carousel-track flex w-max" aria-live="off">
        <div
          aria-label="Technologies"
          className="flex shrink-0 gap-3 pr-3"
          role="list"
        >
          {renderItems()}
        </div>
        <div aria-hidden="true" className="flex shrink-0 gap-3 pr-3">
          {renderItems(true)}
        </div>
      </div>
    </div>
  )
}

export default TechStackCarousel
