import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import {
  ArrowDownUp,
  ArrowRight,
  Leaf,
  RotateCcw,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react'
import categories from '../data/categories.json'
import products from '../data/products.json'
import ProductCard from '../components/ProductCard'
import ShopFilters from '../components/ShopFilters'
import { formatINR } from '../utils/formatters'
import {
  SORT_OPTIONS,
  filterProducts,
  getPriceBounds,
  sortProducts,
} from '../utils/shopFilters'

const PAGE_SIZE = 12

const INITIAL_LOCAL_FILTERS = {
  searchQuery: '',
  countries: [],
  caffeineLevels: [],
  formats: [],
  minPrice: '',
  maxPrice: '',
}

const CAFFEINE_ORDER = ['High', 'Medium', 'Low', 'Caffeine-Free']

function parseCategoriesFromSearch(searchParams) {
  const raw = searchParams.get('category')
  if (!raw) return []

  const tokens = raw
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean)

  const matchedIds = []
  for (const token of tokens) {
    const matched = categories.find(
      (category) => category.slug === token || category.id === token
    )
    if (matched && !matchedIds.includes(matched.id)) {
      matchedIds.push(matched.id)
    }
  }
  return matchedIds
}

function Shop() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [localFilters, setLocalFilters] = useState(INITIAL_LOCAL_FILTERS)
  const [sortBy, setSortBy] = useState('featured')
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false)

  const selectedCategories = useMemo(
    () => parseCategoriesFromSearch(searchParams),
    [searchParams]
  )

  const filters = useMemo(
    () => ({
      ...localFilters,
      categories: selectedCategories,
    }),
    [localFilters, selectedCategories]
  )

  useEffect(() => {
    if (!isMobileFiltersOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsMobileFiltersOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isMobileFiltersOpen])

  const categoryNameById = useMemo(
    () =>
      categories.reduce((acc, category) => {
        acc[category.id] = category.name
        return acc
      }, {}),
    []
  )

  const priceBounds = useMemo(() => getPriceBounds(products), [])

  const categoryOptions = useMemo(() => {
    const counts = products.reduce((acc, product) => {
      acc[product.categoryId] = (acc[product.categoryId] || 0) + 1
      return acc
    }, {})

    return categories.map((category) => ({
      value: category.id,
      label: category.name,
      count: counts[category.id] ?? 0,
    }))
  }, [])

  const countryOptions = useMemo(() => {
    const counts = products.reduce((acc, product) => {
      acc[product.originCountry] = (acc[product.originCountry] || 0) + 1
      return acc
    }, {})

    return Object.keys(counts)
      .sort((a, b) => a.localeCompare(b))
      .map((country) => ({
        value: country,
        label: country,
        count: counts[country],
      }))
  }, [])

  const caffeineOptions = useMemo(() => {
    const counts = products.reduce((acc, product) => {
      acc[product.caffeineLevel] = (acc[product.caffeineLevel] || 0) + 1
      return acc
    }, {})

    return Object.keys(counts)
      .sort((a, b) => {
        const indexA = CAFFEINE_ORDER.indexOf(a)
        const indexB = CAFFEINE_ORDER.indexOf(b)
        return (indexA === -1 ? 99 : indexA) - (indexB === -1 ? 99 : indexB)
      })
      .map((level) => ({
        value: level,
        label: level,
        count: counts[level],
      }))
  }, [])

  const formatOptions = useMemo(() => {
    const counts = products.reduce((acc, product) => {
      acc[product.format] = (acc[product.format] || 0) + 1
      return acc
    }, {})

    return Object.keys(counts)
      .sort((a, b) => a.localeCompare(b))
      .map((format) => ({
        value: format,
        label: format,
        count: counts[format],
      }))
  }, [])

  const filteredProducts = useMemo(
    () => filterProducts(products, filters, categoryNameById),
    [filters, categoryNameById]
  )

  const sortedProducts = useMemo(
    () => sortProducts(filteredProducts, sortBy),
    [filteredProducts, sortBy]
  )

  const visibleProducts = useMemo(
    () => sortedProducts.slice(0, visibleCount),
    [sortedProducts, visibleCount]
  )

  const activeFilterCount =
    selectedCategories.length +
    localFilters.countries.length +
    localFilters.caffeineLevels.length +
    localFilters.formats.length +
    (localFilters.minPrice !== '' ? 1 : 0) +
    (localFilters.maxPrice !== '' ? 1 : 0)

  const hasAnyRefinement =
    activeFilterCount > 0 || localFilters.searchQuery.trim().length > 0

  const updateCategorySearchParams = (nextCategoryIds) => {
    const nextParams = new URLSearchParams(searchParams)
    if (nextCategoryIds.length === 0) {
      nextParams.delete('category')
    } else {
      const slugs = nextCategoryIds
        .map((id) => categories.find((cat) => cat.id === id)?.slug)
        .filter(Boolean)
      nextParams.set('category', slugs.join(','))
    }
    setSearchParams(nextParams, { replace: true })
  }

  const handleToggleFilter = (field, value) => {
    if (field === 'categories') {
      const exists = selectedCategories.includes(value)
      const nextCategories = exists
        ? selectedCategories.filter((item) => item !== value)
        : [...selectedCategories, value]
      updateCategorySearchParams(nextCategories)
      setVisibleCount(PAGE_SIZE)
      return
    }

    setLocalFilters((prev) => {
      const exists = prev[field].includes(value)
      const nextValues = exists
        ? prev[field].filter((item) => item !== value)
        : [...prev[field], value]
      return {
        ...prev,
        [field]: nextValues,
      }
    })
    setVisibleCount(PAGE_SIZE)
  }

  const handlePriceChange = (field, value) => {
    setLocalFilters((prev) => ({
      ...prev,
      [field]: value,
    }))
    setVisibleCount(PAGE_SIZE)
  }

  const handleSearchChange = (value) => {
    setLocalFilters((prev) => ({
      ...prev,
      searchQuery: value,
    }))
    setVisibleCount(PAGE_SIZE)
  }

  const handleSortChange = (value) => {
    setSortBy(value)
    setVisibleCount(PAGE_SIZE)
  }

  const handleClearAll = () => {
    setLocalFilters(INITIAL_LOCAL_FILTERS)
    setVisibleCount(PAGE_SIZE)
    if (searchParams.has('category')) {
      const nextParams = new URLSearchParams(searchParams)
      nextParams.delete('category')
      setSearchParams(nextParams, { replace: true })
    }
  }

  const activeChips = useMemo(() => {
    const chips = []

    if (filters.searchQuery.trim()) {
      chips.push({
        key: 'search',
        kind: 'search',
        label: `Search: "${filters.searchQuery.trim()}"`,
      })
    }

    filters.categories.forEach((catId) => {
      chips.push({
        key: `cat-${catId}`,
        kind: 'toggle',
        field: 'categories',
        value: catId,
        label: categoryNameById[catId] ?? catId,
      })
    })

    filters.countries.forEach((country) => {
      chips.push({
        key: `country-${country}`,
        kind: 'toggle',
        field: 'countries',
        value: country,
        label: country,
      })
    })

    filters.caffeineLevels.forEach((level) => {
      chips.push({
        key: `caffeine-${level}`,
        kind: 'toggle',
        field: 'caffeineLevels',
        value: level,
        label: `Caffeine: ${level}`,
      })
    })

    filters.formats.forEach((format) => {
      chips.push({
        key: `format-${format}`,
        kind: 'toggle',
        field: 'formats',
        value: format,
        label: format,
      })
    })

    if (filters.minPrice !== '') {
      chips.push({
        key: 'min-price',
        kind: 'price',
        field: 'minPrice',
        label: `Min ${formatINR(Number(filters.minPrice))}`,
      })
    }

    if (filters.maxPrice !== '') {
      chips.push({
        key: 'max-price',
        kind: 'price',
        field: 'maxPrice',
        label: `Max ${formatINR(Number(filters.maxPrice))}`,
      })
    }

    return chips
  }, [filters, categoryNameById])

  const handleRemoveChip = (chip) => {
    if (chip.kind === 'search') {
      handleSearchChange('')
      return
    }
    if (chip.kind === 'price') {
      handlePriceChange(chip.field, '')
      return
    }
    handleToggleFilter(chip.field, chip.value)
  }

  const progressPercentage =
    sortedProducts.length > 0
      ? Math.min(
          100,
          Math.round((visibleProducts.length / sortedProducts.length) * 100)
        )
      : 0

  return (
    <div className="w-full">
      {/* Shop Editorial Header */}
      <section
        aria-labelledby="shop-heading"
        className="border-b border-sage/30 bg-gradient-to-b from-soft-white via-cream to-cream"
      >
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="mb-2.5 text-xs font-semibold uppercase tracking-[0.24em] text-gold">
                OCHA Global Tea Pantry
              </p>
              <h1
                id="shop-heading"
                className="font-heading text-4xl font-semibold tracking-tight text-forest sm:text-5xl lg:text-[3.25rem]"
              >
                Explore the Tea Collection
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-charcoal/80 sm:text-base">
                Browse single-origin green, black, white, oolong, yellow, dark,
                and spiced teas alongside naturally caffeine-free herbal and
                fruit infusions.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/origins"
                className="inline-flex items-center gap-2 rounded-2xl border border-sage/40 bg-soft-white px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-forest transition-colors hover:border-gold hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"
              >
                <span>Explore Tea Origins</span>
                <ArrowRight className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
              </Link>

              <div className="inline-flex w-fit items-center gap-3 rounded-2xl border border-sage/40 bg-soft-white px-5 py-3 shadow-xs">
                <Leaf className="h-4 w-4 text-gold" aria-hidden="true" />
                <div>
                  <p className="text-[11px] uppercase tracking-[0.16em] text-charcoal/60">
                    Catalogue
                  </p>
                  <p className="font-heading text-xl font-semibold text-forest">
                    {products.length} Curated Teas
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Shop Content */}
      <section
        aria-label="Tea catalogue and filters"
        className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12"
      >
        {/* Top Toolbar: Search, Mobile Filter Trigger, Sort */}
        <div className="mb-6 flex flex-col gap-3 rounded-2xl border border-sage/35 bg-soft-white p-3.5 shadow-xs sm:p-4 lg:mb-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1">
            <label htmlFor="shop-search" className="sr-only">
              Search teas by name, category, country, region, or ingredients
            </label>
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-charcoal/50"
              aria-hidden="true"
            />
            <input
              id="shop-search"
              type="search"
              value={filters.searchQuery}
              onChange={(event) => handleSearchChange(event.target.value)}
              placeholder="Search teas, origins, regions, or ingredients..."
              className="w-full rounded-full border border-sage/45 bg-cream/65 py-2.5 pr-10 pl-10 text-sm text-charcoal placeholder:text-charcoal/50 transition-colors focus:border-gold focus:bg-soft-white focus:outline-none"
            />
            {filters.searchQuery && (
              <button
                type="button"
                onClick={() => handleSearchChange('')}
                aria-label="Clear search"
                className="absolute top-1/2 right-2.5 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-charcoal/60 transition-colors hover:bg-sage/25 hover:text-forest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 sm:flex-nowrap">
            <button
              type="button"
              onClick={() => setIsMobileFiltersOpen(true)}
              aria-expanded={isMobileFiltersOpen}
              aria-controls="mobile-filter-drawer"
              className="inline-flex items-center gap-2 rounded-full border border-sage/50 bg-cream px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-forest transition-colors hover:border-gold hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold lg:hidden"
            >
              <SlidersHorizontal className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
              <span>Filters</span>
              {activeFilterCount > 0 && (
                <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-forest px-1.5 text-[10px] font-semibold text-soft-white">
                  {activeFilterCount}
                </span>
              )}
            </button>

            <div className="flex flex-1 items-center justify-end gap-2.5 sm:flex-initial">
              <label
                htmlFor="shop-sort"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-charcoal/70"
              >
                <ArrowDownUp className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                <span className="hidden sm:inline">Sort:</span>
              </label>
              <select
                id="shop-sort"
                value={sortBy}
                onChange={(event) => handleSortChange(event.target.value)}
                className="min-w-0 flex-1 rounded-full border border-sage/45 bg-cream/65 px-4 py-2.5 text-xs font-medium text-forest transition-colors focus:border-gold focus:bg-soft-white focus:outline-none sm:w-52 sm:flex-initial sm:text-sm"
              >
                {SORT_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Main Sidebar + Grid */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Desktop Left Sidebar */}
          <aside
            aria-label="Filter teas"
            className="hidden rounded-2xl border border-sage/35 bg-soft-white p-6 shadow-xs lg:sticky lg:top-24 lg:col-span-3 lg:block"
          >
            <ShopFilters
              categoryOptions={categoryOptions}
              countryOptions={countryOptions}
              caffeineOptions={caffeineOptions}
              formatOptions={formatOptions}
              priceBounds={priceBounds}
              filters={filters}
              onToggleFilter={handleToggleFilter}
              onPriceChange={handlePriceChange}
              onClearAll={handleClearAll}
              activeFilterCount={activeFilterCount}
              idPrefix="desktop"
            />
          </aside>

          {/* Product Results Column */}
          <div className="min-w-0 lg:col-span-9">
            {/* Result Status & Active Filter Chips */}
            <div className="mb-5 flex flex-col gap-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm text-charcoal/80">
                  Showing{' '}
                  <span className="font-semibold text-forest">
                    {visibleProducts.length}
                  </span>{' '}
                  of{' '}
                  <span className="font-semibold text-forest">
                    {sortedProducts.length}
                  </span>{' '}
                  {sortedProducts.length === 1 ? 'tea' : 'teas'}
                  {sortedProducts.length !== products.length && (
                    <span className="text-charcoal/60">
                      {' '}
                      (filtered from {products.length} total)
                    </span>
                  )}
                </p>

                {hasAnyRefinement && (
                  <button
                    type="button"
                    onClick={handleClearAll}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-forest transition-colors hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Clear All Filters</span>
                  </button>
                )}
              </div>

              {activeChips.length > 0 && (
                <div
                  aria-label="Active filters"
                  className="flex flex-wrap items-center gap-2"
                >
                  {activeChips.map((chip) => (
                    <button
                      key={chip.key}
                      type="button"
                      onClick={() => handleRemoveChip(chip)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-sage/45 bg-soft-white px-3 py-1 text-xs text-forest transition-colors hover:border-gold hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                    >
                      <span>{chip.label}</span>
                      <X className="h-3 w-3" aria-hidden="true" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Grid or Empty State */}
            {sortedProducts.length > 0 ? (
              <>
                <div className="grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 sm:gap-6 md:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
                  {visibleProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      categoryName={
                        categoryNameById[product.categoryId] ?? 'Specialty Tea'
                      }
                      showFeaturedBadge
                    />
                  ))}
                </div>

                {/* Progressive Loading / Load More */}
                <div className="mt-10 flex flex-col items-center gap-4 border-t border-sage/30 pt-8 text-center">
                  <div className="w-full max-w-xs">
                    <p className="mb-2 text-xs text-charcoal/70">
                      Viewed {visibleProducts.length} of {sortedProducts.length}{' '}
                      teas
                    </p>
                    <div
                      aria-hidden="true"
                      className="h-1.5 w-full overflow-hidden rounded-full bg-sage/25"
                    >
                      <div
                        className="h-full rounded-full bg-gold transition-all duration-300"
                        style={{ width: `${progressPercentage}%` }}
                      />
                    </div>
                  </div>

                  {visibleProducts.length < sortedProducts.length && (
                    <button
                      type="button"
                      onClick={() =>
                        setVisibleCount((prev) => prev + PAGE_SIZE)
                      }
                      className="inline-flex items-center justify-center rounded-full border border-forest/35 bg-soft-white px-8 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-forest transition-colors duration-200 hover:border-gold hover:bg-forest hover:text-soft-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                    >
                      Load More Teas (
                      {Math.min(
                        PAGE_SIZE,
                        sortedProducts.length - visibleProducts.length
                      )}{' '}
                      more)
                    </button>
                  )}
                </div>
              </>
            ) : (
              <div className="rounded-2xl border border-sage/40 bg-soft-white px-6 py-14 text-center shadow-xs sm:px-10">
                <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full border border-sage/50 bg-cream text-forest">
                  <Leaf className="h-5 w-5 text-gold" aria-hidden="true" />
                </div>

                <h2 className="font-heading text-2xl font-semibold text-forest sm:text-3xl">
                  No teas match your current selection
                </h2>

                <p className="mx-auto mt-2.5 max-w-md text-sm leading-relaxed text-charcoal/75">
                  Try broadening your search terms, widening the price range, or
                  clearing one or more active filters.
                </p>

                <button
                  type="button"
                  onClick={handleClearAll}
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-forest px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-soft-white transition-colors duration-200 hover:bg-gold hover:text-forest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Clear All Filters</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Mobile / Tablet Accessible Filter Drawer */}
      {isMobileFiltersOpen && (
        <div
          id="mobile-filter-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Filter teas"
          className="fixed inset-0 z-50 flex lg:hidden"
        >
          <div
            aria-hidden="true"
            onClick={() => setIsMobileFiltersOpen(false)}
            className="fixed inset-0 bg-charcoal/50 backdrop-blur-xs"
          />

          <div className="relative ml-auto flex h-full w-full max-w-sm flex-col bg-soft-white shadow-xl">
            <div className="flex items-center justify-between border-b border-sage/30 px-5 py-4">
              <span className="font-heading text-xl font-semibold text-forest">
                Filter Teas
              </span>
              <button
                type="button"
                onClick={() => setIsMobileFiltersOpen(false)}
                aria-label="Close filter drawer"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-sage/45 bg-cream text-forest transition-colors hover:border-gold hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-5">
              <ShopFilters
                categoryOptions={categoryOptions}
                countryOptions={countryOptions}
                caffeineOptions={caffeineOptions}
                formatOptions={formatOptions}
                priceBounds={priceBounds}
                filters={filters}
                onToggleFilter={handleToggleFilter}
                onPriceChange={handlePriceChange}
                onClearAll={handleClearAll}
                activeFilterCount={activeFilterCount}
                idPrefix="mobile"
              />
            </div>

            <div className="flex items-center gap-3 border-t border-sage/30 bg-cream px-5 py-4">
              <button
                type="button"
                onClick={handleClearAll}
                disabled={!hasAnyRefinement}
                className="inline-flex flex-1 items-center justify-center rounded-full border border-sage/50 bg-soft-white px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-forest transition-colors hover:border-gold disabled:cursor-not-allowed disabled:opacity-45"
              >
                Clear All
              </button>
              <button
                type="button"
                onClick={() => setIsMobileFiltersOpen(false)}
                className="inline-flex flex-1 items-center justify-center rounded-full bg-forest px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-soft-white transition-colors hover:bg-gold hover:text-forest"
              >
                Show {sortedProducts.length}{' '}
                {sortedProducts.length === 1 ? 'Tea' : 'Teas'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Shop
