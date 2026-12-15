export function formatINR(amount) {
  if (typeof amount !== 'number' || Number.isNaN(amount)) {
    return ''
  }

  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)
}

export function getStartingVariant(weightVariants = []) {
  if (!Array.isArray(weightVariants) || weightVariants.length === 0) {
    return null
  }

  return (
    weightVariants.find((variant) => variant.weight === '100g') ??
    weightVariants[0]
  )
}

export function getLowestPrice(weightVariants = []) {
  if (!Array.isArray(weightVariants) || weightVariants.length === 0) {
    return 0
  }

  return Math.min(...weightVariants.map((variant) => variant.price))
}

export function formatOrderDate(isoDate) {
  if (!isoDate) return 'Date unavailable'
  const date = new Date(isoDate)
  if (Number.isNaN(date.getTime())) return 'Date unavailable'
  return new Intl.DateTimeFormat('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(date)
}
