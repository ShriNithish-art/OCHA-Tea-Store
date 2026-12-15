export const CART_STORAGE_KEY = 'ocha_cart'

export function getCartItemKey(productId, selectedWeight) {
  return `${productId}::${selectedWeight}`
}

function findMatchingVariant(product, selectedWeight) {
  if (!product || !Array.isArray(product.weightVariants)) return null
  return (
    product.weightVariants.find(
      (variant) => variant.weight === selectedWeight
    ) ?? null
  )
}

export function reconcileCartItems(rawItems, catalogProducts = []) {
  if (!Array.isArray(rawItems) || !Array.isArray(catalogProducts)) {
    return []
  }

  const productById = new Map(
    catalogProducts.map((product) => [product.id, product])
  )
  const mergedByKey = new Map()

  for (const raw of rawItems) {
    if (!raw || typeof raw !== 'object') continue

    const product = productById.get(raw.productId)
    if (!product) continue

    const variant = findMatchingVariant(product, raw.selectedWeight)
    if (!variant) continue

    const stock = typeof product.stock === 'number' ? product.stock : 0
    if (stock <= 0) continue

    const parsedQty = Number(raw.quantity)
    if (!Number.isFinite(parsedQty) || parsedQty < 1) continue

    const key = getCartItemKey(product.id, variant.weight)
    const existing = mergedByKey.get(key)
    const combinedQty = (existing ? existing.quantity : 0) + Math.floor(parsedQty)
    const clampedQty = Math.min(stock, Math.max(1, combinedQty))

    mergedByKey.set(key, {
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: product.image,
      selectedWeight: variant.weight,
      unitPrice: variant.price,
      quantity: clampedQty,
      stock,
    })
  }

  return Array.from(mergedByKey.values())
}

export function loadCartFromStorage(catalogProducts = []) {
  if (typeof window === 'undefined' || !window.localStorage) {
    return []
  }

  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return reconcileCartItems(parsed, catalogProducts)
  } catch {
    return []
  }
}

export function saveCartToStorage(items) {
  if (typeof window === 'undefined' || !window.localStorage) {
    return
  }

  try {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items))
  } catch {
    // Ignore storage quota or private-browsing write restrictions
  }
}

export function addCartItem(
  items,
  product,
  selectedWeight,
  quantityToAdd = 1,
  catalogProducts = []
) {
  const authoritativeProduct =
    catalogProducts.find((item) => item.id === product?.id) ?? product
  if (!authoritativeProduct) return items

  const stock =
    typeof authoritativeProduct.stock === 'number'
      ? authoritativeProduct.stock
      : 0
  if (stock <= 0) return items

  const variant = findMatchingVariant(authoritativeProduct, selectedWeight)
  if (!variant) return items

  const parsedAdd = Number(quantityToAdd)
  if (!Number.isFinite(parsedAdd) || parsedAdd < 1) return items
  const normalizedAdd = Math.floor(parsedAdd)

  const targetKey = getCartItemKey(authoritativeProduct.id, variant.weight)
  const existingIndex = items.findIndex(
    (item) => getCartItemKey(item.productId, item.selectedWeight) === targetKey
  )

  if (existingIndex !== -1) {
    return items.map((item, index) => {
      if (index !== existingIndex) return item
      const nextQty = Math.min(stock, item.quantity + normalizedAdd)
      return {
        ...item,
        unitPrice: variant.price,
        stock,
        quantity: nextQty,
      }
    })
  }

  return [
    ...items,
    {
      productId: authoritativeProduct.id,
      slug: authoritativeProduct.slug,
      name: authoritativeProduct.name,
      image: authoritativeProduct.image,
      selectedWeight: variant.weight,
      unitPrice: variant.price,
      quantity: Math.min(stock, normalizedAdd),
      stock,
    },
  ]
}

export function updateCartItemQuantity(
  items,
  productId,
  selectedWeight,
  nextQuantity
) {
  const parsed = Number(nextQuantity)
  if (!Number.isFinite(parsed)) return items

  const targetKey = getCartItemKey(productId, selectedWeight)
  return items.map((item) => {
    if (getCartItemKey(item.productId, item.selectedWeight) !== targetKey) {
      return item
    }
    const maxQty = typeof item.stock === 'number' && item.stock > 0 ? item.stock : 1
    const clamped = Math.min(maxQty, Math.max(1, Math.floor(parsed)))
    return {
      ...item,
      quantity: clamped,
    }
  })
}

export function removeCartItem(items, productId, selectedWeight) {
  const targetKey = getCartItemKey(productId, selectedWeight)
  return items.filter(
    (item) => getCartItemKey(item.productId, item.selectedWeight) !== targetKey
  )
}

export function getCartTotals(items = []) {
  return items.reduce(
    (acc, item) => {
      acc.totalQuantity += item.quantity
      acc.subtotal += item.unitPrice * item.quantity
      return acc
    },
    { totalQuantity: 0, subtotal: 0 }
  )
}
