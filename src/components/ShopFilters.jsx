import { RotateCcw } from 'lucide-react'
import { formatINR } from '../utils/formatters'

function FilterCheckboxGroup({
  title,
  options,
  selectedValues,
  onToggle,
  idPrefix,
}) {
  return (
    <fieldset className="border-b border-sage/25 pb-5 last:border-b-0 last:pb-0">
      <legend className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-forest">
        {title}
      </legend>

      <div className="space-y-2">
        {options.map((option) => {
          const inputId = `${idPrefix}-${option.value}`
          const isChecked = selectedValues.includes(option.value)

          return (
            <label
              key={option.value}
              htmlFor={inputId}
              className="flex cursor-pointer items-center justify-between gap-2 rounded-lg px-2 py-1 text-sm text-charcoal/85 transition-colors hover:bg-cream/80"
            >
              <span className="flex min-w-0 items-center gap-2.5">
                <input
                  id={inputId}
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => onToggle(option.value)}
                  className="h-4 w-4 shrink-0 rounded border-sage text-forest accent-forest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                />
                <span className="truncate">{option.label}</span>
              </span>
              {typeof option.count === 'number' && (
                <span className="shrink-0 text-xs text-charcoal/50">
                  {option.count}
                </span>
              )}
            </label>
          )
        })}
      </div>
    </fieldset>
  )
}

function ShopFilters({
  categoryOptions,
  countryOptions,
  caffeineOptions,
  formatOptions,
  priceBounds,
  filters,
  onToggleFilter,
  onPriceChange,
  onClearAll,
  activeFilterCount,
  idPrefix = 'desktop',
}) {
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between border-b border-sage/30 pb-3.5">
        <div>
          <h2 className="font-heading text-2xl font-semibold text-forest">
            Refine Selection
          </h2>
          <p className="text-xs text-charcoal/65">
            {activeFilterCount > 0
              ? `${activeFilterCount} active filter${activeFilterCount === 1 ? '' : 's'}`
              : 'All filters apply together'}
          </p>
        </div>

        {activeFilterCount > 0 && (
          <button
            type="button"
            onClick={onClearAll}
            className="inline-flex items-center gap-1.5 rounded-full border border-sage/50 bg-cream px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-forest transition-colors hover:border-gold hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            <span>Clear</span>
          </button>
        )}
      </div>

      <FilterCheckboxGroup
        title="Tea Category"
        options={categoryOptions}
        selectedValues={filters.categories}
        onToggle={(value) => onToggleFilter('categories', value)}
        idPrefix={`${idPrefix}-cat`}
      />

      <FilterCheckboxGroup
        title="Country of Origin"
        options={countryOptions}
        selectedValues={filters.countries}
        onToggle={(value) => onToggleFilter('countries', value)}
        idPrefix={`${idPrefix}-country`}
      />

      <FilterCheckboxGroup
        title="Caffeine Level"
        options={caffeineOptions}
        selectedValues={filters.caffeineLevels}
        onToggle={(value) => onToggleFilter('caffeineLevels', value)}
        idPrefix={`${idPrefix}-caffeine`}
      />

      <FilterCheckboxGroup
        title="Format"
        options={formatOptions}
        selectedValues={filters.formats}
        onToggle={(value) => onToggleFilter('formats', value)}
        idPrefix={`${idPrefix}-format`}
      />

      <fieldset className="pt-1">
        <legend className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-forest">
          Price Range (100g)
        </legend>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label
              htmlFor={`${idPrefix}-min-price`}
              className="mb-1 block text-[11px] font-medium text-charcoal/70"
            >
              Min (INR)
            </label>
            <div className="relative">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-xs text-charcoal/55"
              >
                &#8377;
              </span>
              <input
                id={`${idPrefix}-min-price`}
                type="number"
                min={0}
                inputMode="numeric"
                placeholder={String(priceBounds.min)}
                value={filters.minPrice}
                onChange={(event) => onPriceChange('minPrice', event.target.value)}
                className="w-full rounded-xl border border-sage/45 bg-cream/60 py-2 pr-2.5 pl-6 text-sm text-charcoal placeholder:text-charcoal/45 focus:border-gold focus:bg-soft-white focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor={`${idPrefix}-max-price`}
              className="mb-1 block text-[11px] font-medium text-charcoal/70"
            >
              Max (INR)
            </label>
            <div className="relative">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-xs text-charcoal/55"
              >
                &#8377;
              </span>
              <input
                id={`${idPrefix}-max-price`}
                type="number"
                min={0}
                inputMode="numeric"
                placeholder={String(priceBounds.max)}
                value={filters.maxPrice}
                onChange={(event) => onPriceChange('maxPrice', event.target.value)}
                className="w-full rounded-xl border border-sage/45 bg-cream/60 py-2 pr-2.5 pl-6 text-sm text-charcoal placeholder:text-charcoal/45 focus:border-gold focus:bg-soft-white focus:outline-none"
              />
            </div>
          </div>
        </div>

        <p className="mt-2 text-[11px] text-charcoal/60">
          Catalogue range: {formatINR(priceBounds.min)} &ndash;{' '}
          {formatINR(priceBounds.max)}
        </p>
      </fieldset>
    </div>
  )
}

export default ShopFilters
