import { getCartItemKey } from './cartHelpers.js'

export const ORDER_STORAGE_KEY = 'ocha_orders'

export const ORDER_PROGRESS_STAGES = [
  'Placed',
  'Processing',
  'Shipped',
  'Delivered',
]

export const ORDER_STATUS_META = {
  Placed: {
    label: 'Placed',
    badgeClass: 'border-forest/30 bg-forest/10 text-forest',
    dotClass: 'bg-forest',
    description: 'Order recorded and awaiting preparation.',
  },
  Processing: {
    label: 'Processing',
    badgeClass: 'border-gold/45 bg-gold/15 text-forest',
    dotClass: 'bg-gold',
    description: 'Leaves are being weighed, packed, and sealed.',
  },
  Shipped: {
    label: 'Shipped',
    badgeClass: 'border-sage/60 bg-sage/30 text-forest',
    dotClass: 'bg-forest',
    description: 'Order has left the tea house for delivery.',
  },
  Delivered: {
    label: 'Delivered',
    badgeClass: 'border-forest bg-forest text-soft-white',
    dotClass: 'bg-gold',
    description: 'Order has arrived at its destination.',
  },
  Cancelled: {
    label: 'Cancelled',
    badgeClass: 'border-red-700/30 bg-red-50 text-red-900',
    dotClass: 'bg-red-700',
    description: 'This order has been cancelled.',
  },
}

export function getOrderStatusMeta(status) {
  return ORDER_STATUS_META[status] ?? ORDER_STATUS_META.Placed
}

const INDIAN_PHONE_REGEX = /^(?:\+91|91|0)?[6-9]\d{9}$/
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PIN_CODE_REGEX = /^\d{6}$/

export const INITIAL_CHECKOUT_FORM = {
  fullName: '',
  phone: '',
  email: '',
  houseNumber: '',
  streetAddress: '',
  city: '',
  state: '',
  pinCode: '',
  deliveryInstructions: '',
}

export function validateCheckoutForm(formData = {}) {
  const sanitized = {
    fullName: String(formData.fullName ?? '').trim(),
    phone: String(formData.phone ?? '').trim(),
    email: String(formData.email ?? '').trim(),
    houseNumber: String(formData.houseNumber ?? '').trim(),
    streetAddress: String(formData.streetAddress ?? '').trim(),
    city: String(formData.city ?? '').trim(),
    state: String(formData.state ?? '').trim(),
    pinCode: String(formData.pinCode ?? '').trim(),
    deliveryInstructions: String(formData.deliveryInstructions ?? '').trim(),
  }

  const errors = {}

  if (!sanitized.fullName) {
    errors.fullName = 'Please enter your full name.'
  }

  const normalizedPhone = sanitized.phone.replace(/[\s()-]/g, '')
  if (!sanitized.phone) {
    errors.phone = 'Please enter your mobile number.'
  } else if (!INDIAN_PHONE_REGEX.test(normalizedPhone)) {
    errors.phone =
      'Enter a valid 10-digit Indian mobile number (starting with 6–9).'
  }

  if (!sanitized.email) {
    errors.email = 'Please enter your email address.'
  } else if (!EMAIL_REGEX.test(sanitized.email)) {
    errors.email = 'Please enter a valid email address.'
  }

  if (!sanitized.houseNumber) {
    errors.houseNumber = 'Please enter your house number or building name.'
  }

  if (!sanitized.streetAddress) {
    errors.streetAddress = 'Please enter your street address.'
  }

  if (!sanitized.city) {
    errors.city = 'Please enter your city.'
  }

  if (!sanitized.state) {
    errors.state = 'Please enter your state.'
  }

  if (!sanitized.pinCode) {
    errors.pinCode = 'Please enter your 6-digit PIN code.'
  } else if (!PIN_CODE_REGEX.test(sanitized.pinCode)) {
    errors.pinCode = 'PIN code must contain exactly 6 digits.'
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    sanitized,
  }
}

function normalizeStoredOrder(order) {
  const safeItems = Array.isArray(order.items)
    ? order.items.filter(
        (item) =>
          item &&
          typeof item === 'object' &&
          typeof item.name === 'string' &&
          typeof item.quantity === 'number' &&
          typeof item.unitPrice === 'number'
      )
    : []

  const computedItemCount = safeItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  )
  const computedSubtotal = safeItems.reduce(
    (sum, item) =>
      sum +
      (typeof item.subtotal === 'number'
        ? item.subtotal
        : item.unitPrice * item.quantity),
    0
  )

  return {
    ...order,
    status: ORDER_STATUS_META[order.status] ? order.status : 'Placed',
    items: safeItems,
    totalItemCount:
      typeof order.totalItemCount === 'number'
        ? order.totalItemCount
        : computedItemCount,
    orderSubtotal:
      typeof order.orderSubtotal === 'number'
        ? order.orderSubtotal
        : computedSubtotal,
    finalTotal:
      typeof order.finalTotal === 'number'
        ? order.finalTotal
        : computedSubtotal,
    shippingStatus:
      order.shippingStatus ?? 'Not charged in demo (Calculated at checkout)',
    customer:
      order.customer && typeof order.customer === 'object'
        ? order.customer
        : { fullName: 'Customer', phone: '', email: '' },
    deliveryAddress:
      order.deliveryAddress && typeof order.deliveryAddress === 'object'
        ? order.deliveryAddress
        : {
            houseNumber: '',
            streetAddress: '',
            city: '',
            state: '',
            pinCode: '',
            deliveryInstructions: '',
          },
  }
}

export function getAllOrders() {
  if (typeof window === 'undefined' || !window.localStorage) {
    return []
  }

  try {
    const raw = window.localStorage.getItem(ORDER_STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []

    return parsed
      .filter(
        (order) =>
          order &&
          typeof order === 'object' &&
          typeof order.id === 'string' &&
          typeof order.orderReference === 'string' &&
          Array.isArray(order.items)
      )
      .map(normalizeStoredOrder)
      .sort((a, b) => {
        const timeA = Date.parse(a.createdAt ?? '')
        const timeB = Date.parse(b.createdAt ?? '')
        return (Number.isNaN(timeB) ? 0 : timeB) - (Number.isNaN(timeA) ? 0 : timeA)
      })
  } catch {
    return []
  }
}

export function getOrderById(orderId) {
  if (!orderId) return null
  const orders = getAllOrders()
  return (
    orders.find(
      (order) => order.id === orderId || order.orderReference === orderId
    ) ?? null
  )
}

export function saveOrder(order) {
  if (typeof window === 'undefined' || !window.localStorage) {
    return false
  }
  if (!order || !order.id) return false

  try {
    const existing = getAllOrders()
    const nextOrders = [order, ...existing.filter((item) => item.id !== order.id)]
    window.localStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify(nextOrders))
    return true
  } catch {
    return false
  }
}

export function verifyCartForOrder(cartItems = [], catalogProducts = []) {
  if (!Array.isArray(cartItems) || cartItems.length === 0) {
    return {
      ok: false,
      error: 'Your shopping cart is empty.',
      verifiedItems: [],
      totalItemCount: 0,
      orderSubtotal: 0,
    }
  }

  const productById = new Map(
    catalogProducts.map((product) => [product.id, product])
  )
  const mergedCounts = new Map()
  const verifiedItems = []

  for (const cartItem of cartItems) {
    const product = productById.get(cartItem.productId)
    if (!product) {
      return {
        ok: false,
        error: `"${cartItem.name}" is no longer available in the catalogue.`,
        verifiedItems: [],
        totalItemCount: 0,
        orderSubtotal: 0,
      }
    }

    const variant = Array.isArray(product.weightVariants)
      ? product.weightVariants.find(
          (item) => item.weight === cartItem.selectedWeight
        )
      : null

    if (!variant) {
      return {
        ok: false,
        error: `Selected weight (${cartItem.selectedWeight}) for "${product.name}" is unavailable.`,
        verifiedItems: [],
        totalItemCount: 0,
        orderSubtotal: 0,
      }
    }

    const stock = typeof product.stock === 'number' ? product.stock : 0
    const qty = Number(cartItem.quantity)
    const key = getCartItemKey(product.id, variant.weight)
    const nextMergedQty = (mergedCounts.get(key) ?? 0) + qty

    if (stock <= 0) {
      return {
        ok: false,
        error: `"${product.name}" is currently out of stock.`,
        verifiedItems: [],
        totalItemCount: 0,
        orderSubtotal: 0,
      }
    }

    if (!Number.isInteger(qty) || qty < 1 || nextMergedQty > stock) {
      return {
        ok: false,
        error: `Requested quantity for "${product.name}" (${variant.weight}) exceeds available stock (${stock}).`,
        verifiedItems: [],
        totalItemCount: 0,
        orderSubtotal: 0,
      }
    }

    mergedCounts.set(key, nextMergedQty)

    verifiedItems.push({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: product.image,
      selectedWeight: variant.weight,
      quantity: qty,
      unitPrice: variant.price,
      subtotal: variant.price * qty,
    })
  }

  const totalItemCount = verifiedItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  )
  const orderSubtotal = verifiedItems.reduce(
    (sum, item) => sum + item.subtotal,
    0
  )

  return {
    ok: true,
    error: null,
    verifiedItems,
    totalItemCount,
    orderSubtotal,
  }
}

export function prepareReorderItems(
  orderItems = [],
  catalogProducts = [],
  currentCartItems = []
) {
  const added = []
  const unavailable = []

  if (!Array.isArray(orderItems) || orderItems.length === 0) {
    return { added, unavailable }
  }

  const productById = new Map(
    catalogProducts.map((product) => [product.id, product])
  )
  const productBySlug = new Map(
    catalogProducts.map((product) => [product.slug, product])
  )

  const runningCartQtyByKey = new Map()
  for (const cartItem of currentCartItems) {
    const key = getCartItemKey(cartItem.productId, cartItem.selectedWeight)
    runningCartQtyByKey.set(
      key,
      (runningCartQtyByKey.get(key) ?? 0) + Number(cartItem.quantity || 0)
    )
  }

  for (const orderItem of orderItems) {
    const label = `${orderItem.name}${
      orderItem.selectedWeight ? ` (${orderItem.selectedWeight})` : ''
    }`

    const product =
      productById.get(orderItem.productId) ??
      productBySlug.get(orderItem.slug) ??
      null

    if (!product) {
      unavailable.push({
        name: orderItem.name,
        selectedWeight: orderItem.selectedWeight,
        reason: 'This tea is no longer available in our catalogue.',
      })
      continue
    }

    const variant = Array.isArray(product.weightVariants)
      ? product.weightVariants.find(
          (item) => item.weight === orderItem.selectedWeight
        )
      : null

    if (!variant) {
      unavailable.push({
        name: product.name,
        selectedWeight: orderItem.selectedWeight,
        reason: `Weight option ${orderItem.selectedWeight} is currently unavailable.`,
      })
      continue
    }

    const stock = typeof product.stock === 'number' ? product.stock : 0
    if (stock <= 0) {
      unavailable.push({
        name: product.name,
        selectedWeight: variant.weight,
        reason: `${label} is currently out of stock.`,
      })
      continue
    }

    const key = getCartItemKey(product.id, variant.weight)
    const inCartQty = runningCartQtyByKey.get(key) ?? 0
    const remainingStock = Math.max(0, stock - inCartQty)

    if (remainingStock <= 0) {
      unavailable.push({
        name: product.name,
        selectedWeight: variant.weight,
        reason: `Maximum available stock (${stock}) is already in your bag.`,
      })
      continue
    }

    const requestedQty = Math.max(1, Math.floor(Number(orderItem.quantity) || 1))
    const addableQty = Math.min(requestedQty, remainingStock)
    runningCartQtyByKey.set(key, inCartQty + addableQty)

    added.push({
      product,
      selectedWeight: variant.weight,
      quantity: addableQty,
      requestedQuantity: requestedQty,
      currentUnitPrice: variant.price,
      clamped: addableQty < requestedQty,
    })
  }

  return { added, unavailable }
}

function generateUniqueIdentifiers(existingOrders = []) {
  const existingIds = new Set(existingOrders.map((item) => item.id))
  const existingRefs = new Set(
    existingOrders.map((item) => item.orderReference)
  )

  const now = new Date()
  const datePart = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, '0'),
    String(now.getDate()).padStart(2, '0'),
  ].join('')

  let orderId = ''
  let orderReference = ''

  for (let attempt = 0; attempt < 10; attempt += 1) {
    const suffix = Math.random().toString(36).slice(2, 6).toUpperCase()
    const candidateId = `ord_${now.getTime()}_${suffix.toLowerCase()}`
    const candidateRef = `OCHA-${datePart}-${suffix}`

    if (!existingIds.has(candidateId) && !existingRefs.has(candidateRef)) {
      orderId = candidateId
      orderReference = candidateRef
      break
    }
  }

  if (!orderId) {
    orderId = `ord_${now.getTime()}`
    orderReference = `OCHA-${datePart}-${String(now.getTime()).slice(-4)}`
  }

  return { orderId, orderReference, createdAt: now.toISOString() }
}

export function createOrderSnapshot({
  sanitizedCustomer,
  verifiedCart,
  existingOrders = [],
}) {
  const { orderId, orderReference, createdAt } =
    generateUniqueIdentifiers(existingOrders)

  return {
    id: orderId,
    orderReference,
    createdAt,
    status: 'Placed',
    paymentMethod: 'Cash on Delivery (Demo)',
    customer: {
      fullName: sanitizedCustomer.fullName,
      phone: sanitizedCustomer.phone,
      email: sanitizedCustomer.email,
    },
    deliveryAddress: {
      houseNumber: sanitizedCustomer.houseNumber,
      streetAddress: sanitizedCustomer.streetAddress,
      city: sanitizedCustomer.city,
      state: sanitizedCustomer.state,
      pinCode: sanitizedCustomer.pinCode,
      deliveryInstructions: sanitizedCustomer.deliveryInstructions,
    },
    items: verifiedCart.verifiedItems,
    totalItemCount: verifiedCart.totalItemCount,
    orderSubtotal: verifiedCart.orderSubtotal,
    shippingAmount: 0,
    shippingStatus: 'Not charged in demo (Calculated at checkout)',
    finalTotal: verifiedCart.orderSubtotal,
  }
}
