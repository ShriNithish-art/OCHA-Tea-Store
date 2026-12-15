export function getOriginBySlug(origins = [], slug) {
  if (!slug || !Array.isArray(origins)) return null
  return origins.find((origin) => origin.slug === slug) ?? null
}

export function getProductsByOriginCountry(products = [], countryName) {
  if (!countryName || !Array.isArray(products)) return []
  const normalized = countryName.trim().toLowerCase()
  return products.filter(
    (product) => (product.originCountry ?? '').trim().toLowerCase() === normalized
  )
}

export function getCategoriesForOrigin(origin, categories = []) {
  if (!origin || !Array.isArray(origin.categoryIds)) return []
  const byId = new Map(categories.map((cat) => [cat.id, cat]))
  return origin.categoryIds.map((id) => byId.get(id)).filter(Boolean)
}
