import { getLowestPrice } from './formatters.js'

export const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'name-asc', label: 'Name: A to Z' },
  { value: 'name-desc', label: 'Name: Z to A' },
]

export function getPriceBounds(products = []) {
  if (!Array.isArray(products) || products.length === 0) {
    return { min: 0, max: 0 }
  }

  const prices = products.map((product) => getLowestPrice(product.weightVariants))
  return {
    min: Math.min(...prices),
    max: Math.max(...prices),
  }
}

export function filterProducts(products, filters, categoryNameById = {}) {
  const {
    searchQuery = '',
    categories = [],
    countries = [],
    caffeineLevels = [],
    formats = [],
    minPrice = '',
    maxPrice = '',
  } = filters

  const normalizedQuery = searchQuery.trim().toLowerCase()
  const parsedMin = minPrice === '' ? null : Number(minPrice)
  const parsedMax = maxPrice === '' ? null : Number(maxPrice)

  return products.filter((product) => {
    if (categories.length > 0 && !categories.includes(product.categoryId)) {
      return false
    }

    if (countries.length > 0 && !countries.includes(product.originCountry)) {
      return false
    }

    if (
      caffeineLevels.length > 0 &&
      !caffeineLevels.includes(product.caffeineLevel)
    ) {
      return false
    }

    if (formats.length > 0 && !formats.includes(product.format)) {
      return false
    }

    const lowestPrice = getLowestPrice(product.weightVariants)
    if (parsedMin !== null && !Number.isNaN(parsedMin) && lowestPrice < parsedMin) {
      return false
    }
    if (parsedMax !== null && !Number.isNaN(parsedMax) && lowestPrice > parsedMax) {
      return false
    }

    if (normalizedQuery) {
      const categoryName = categoryNameById[product.categoryId] ?? ''
      const searchableText = [
        product.name,
        categoryName,
        product.originCountry,
        product.originRegion,
        ...(Array.isArray(product.ingredients) ? product.ingredients : []),
      ]
        .join(' ')
        .toLowerCase()

      if (!searchableText.includes(normalizedQuery)) {
        return false
      }
    }

    return true
  })
}

export function sortProducts(products, sortBy = 'featured') {
  const copy = [...products]

  switch (sortBy) {
    case 'price-asc':
      return copy.sort(
        (a, b) =>
          getLowestPrice(a.weightVariants) - getLowestPrice(b.weightVariants)
      )
    case 'price-desc':
      return copy.sort(
        (a, b) =>
          getLowestPrice(b.weightVariants) - getLowestPrice(a.weightVariants)
      )
    case 'name-asc':
      return copy.sort((a, b) => a.name.localeCompare(b.name))
    case 'name-desc':
      return copy.sort((a, b) => b.name.localeCompare(a.name))
    case 'featured':
    default:
      return copy.sort((a, b) => Number(b.featured) - Number(a.featured))
  }
}
