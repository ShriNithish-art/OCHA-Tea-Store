export function getProductBySlug(products = [], slug) {
  if (!slug || !Array.isArray(products)) return null
  return products.find((product) => product.slug === slug) ?? null
}

export function getRelatedProducts(currentProduct, allProducts = [], limit = 4) {
  if (!currentProduct || !Array.isArray(allProducts)) return []

  const candidates = allProducts.filter(
    (item) => item.id !== currentProduct.id && item.slug !== currentProduct.slug
  )

  const sameCategory = candidates.filter(
    (item) => item.categoryId === currentProduct.categoryId
  )

  const usedIds = new Set(sameCategory.map((item) => item.id))

  if (sameCategory.length >= limit) {
    return sameCategory.slice(0, limit)
  }

  const sameOrigin = candidates.filter(
    (item) =>
      !usedIds.has(item.id) &&
      item.originCountry === currentProduct.originCountry
  )

  return [...sameCategory, ...sameOrigin].slice(0, limit)
}
