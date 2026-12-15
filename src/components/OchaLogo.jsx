const SIZE_STYLES = {
  sm: {
    svg: 'h-8 w-8 sm:h-9 sm:w-9',
    wordmark: 'text-xl sm:text-2xl',
    gap: 'gap-2.5',
  },
  md: {
    svg: 'h-9 w-9 sm:h-10 sm:w-10',
    wordmark: 'text-2xl sm:text-[1.75rem]',
    gap: 'gap-2.5',
  },
  lg: {
    svg: 'h-11 w-11 sm:h-12 sm:w-12',
    wordmark: 'text-3xl sm:text-[2.1rem]',
    gap: 'gap-3',
  },
}

const VARIANT_STYLES = {
  default: {
    monogram: 'text-forest',
    wordmark: 'text-[#B89555] group-hover:text-forest',
  },
  inverse: {
    monogram: 'text-cream',
    wordmark: 'text-[#B89555] group-hover:text-cream',
  },
}

function OchaLogo({
  variant = 'default',
  size = 'md',
  layout = 'horizontal',
  className = '',
}) {
  const sizeConfig = SIZE_STYLES[size] ?? SIZE_STYLES.md
  const variantConfig = VARIANT_STYLES[variant] ?? VARIANT_STYLES.default
  const isStacked = layout === 'stacked'

  return (
    <span
      className={`inline-flex bg-transparent ${
        isStacked ? 'flex-col items-center text-center' : 'flex-row items-center'
      } ${sizeConfig.gap} ${className}`}
    >
      <svg
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={`shrink-0 transition-transform duration-300 group-hover:scale-[1.03] ${sizeConfig.svg} ${variantConfig.monogram}`}
      >
        {/* Sculpted calligraphic "O" outer letterform */}
        <path
          d="M20.2 7.2C12.3 7.8 8.3 14.5 8.5 22.6C8.7 31 14.2 37 22.2 37C29.6 37 35 31.3 35.2 22.5C35.3 19.7 34.6 17.1 33.3 15"
          stroke="currentColor"
          strokeWidth="2.15"
          strokeLinecap="round"
        />

        {/* Inner serif contrast curve */}
        <path
          d="M18.6 10.6C13.6 11.6 11.7 16.7 11.9 22.6C12.1 28.9 16.2 33.6 22.2 33.6C27.5 33.6 31.6 29.3 31.8 22.5"
          stroke="currentColor"
          strokeWidth="1.05"
          strokeLinecap="round"
          strokeOpacity="0.72"
        />

        {/* Primary tea leaf completing the upper-right crown of the "O" */}
        <path
          d="M33.2 14.8C32.7 10.2 27.6 6.8 21.6 7.4C24.5 11.2 28.8 13.7 33.2 14.8Z"
          fill="#B89555"
          fillOpacity="0.24"
          stroke="#B89555"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M32.8 14.5C29.4 11.9 26.2 9.7 23.1 8.1"
          stroke="#B89555"
          strokeWidth="1.05"
          strokeLinecap="round"
        />

        {/* Delicate sprouting tea bud rising from the crown stem */}
        <path
          d="M32.4 13.9C35.3 11.5 37.1 8.9 36.3 6.3C33.7 7.3 32 9.9 32.4 13.9Z"
          fill="currentColor"
          fillOpacity="0.14"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinejoin="round"
        />
        <path
          d="M32.6 13.5C34.1 11.2 35.1 9.4 35.8 7.5"
          stroke="currentColor"
          strokeWidth="0.95"
          strokeLinecap="round"
        />
      </svg>

      <span
        className={`font-heading font-semibold leading-none tracking-[0.24em] transition-colors duration-300 ${sizeConfig.wordmark} ${variantConfig.wordmark}`}
      >
        OCHA
      </span>
    </span>
  )
}

export default OchaLogo
