function SectionHeader({
  id,
  eyebrow,
  title,
  subtitle,
  align = 'center',
  theme = 'light',
  action = null,
}) {
  const isCentered = align === 'center'
  const isDark = theme === 'dark'

  return (
    <div
      className={
        isCentered
          ? 'mx-auto mb-12 max-w-2xl text-center lg:mb-14'
          : 'mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between lg:mb-12'
      }
    >
      <div className={isCentered ? '' : 'max-w-2xl'}>
        {eyebrow && (
          <p
            className={`mb-2.5 text-xs font-semibold uppercase tracking-[0.24em] ${
              isDark ? 'text-gold' : 'text-gold'
            }`}
          >
            {eyebrow}
          </p>
        )}

        <h2
          id={id}
          className={`font-heading text-3xl font-semibold tracking-tight sm:text-4xl lg:text-[2.65rem] ${
            isDark ? 'text-cream' : 'text-forest'
          }`}
        >
          {title}
        </h2>

        {subtitle && (
          <p
            className={`mt-3 text-sm leading-relaxed sm:text-base ${
              isDark ? 'text-cream/80' : 'text-charcoal/75'
            }`}
          >
            {subtitle}
          </p>
        )}
      </div>

      {action && <div className="shrink-0">{action}</div>}
    </div>
  )
}

export default SectionHeader
