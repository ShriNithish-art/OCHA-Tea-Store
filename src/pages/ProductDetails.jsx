import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Clock,
  Coffee,
  Leaf,
  MapPin,
  Minus,
  Package,
  Plus,
  Scale,
  ShoppingBag,
  Sparkles,
  Thermometer,
} from 'lucide-react'
import products from '../data/products.json'
import categories from '../data/categories.json'
import origins from '../data/origins.json'
import TeaImage from '../components/TeaImage'
import ProductCard from '../components/ProductCard'
import SectionHeader from '../components/SectionHeader'
import { useCart } from '../hooks/useCart'
import { formatINR, getStartingVariant } from '../utils/formatters'
import { getCartItemKey } from '../utils/cartHelpers'
import { getProductBySlug, getRelatedProducts } from '../utils/productHelpers'

function ProductNotFound({ slug }) {
  return (
    <div className="flex flex-1 items-center justify-center px-4 py-16 sm:px-6 lg:px-8">
      <section
        aria-labelledby="product-not-found-heading"
        className="w-full max-w-xl rounded-2xl border border-sage/40 bg-soft-white px-6 py-14 text-center shadow-xs sm:px-12"
      >
        <div className="mx-auto mb-6 flex h-12 w-12 items-center justify-center rounded-full border border-sage/50 bg-cream text-forest">
          <Leaf className="h-5 w-5 text-gold" aria-hidden="true" />
        </div>

        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.22em] text-gold">
          Tea Not Found
        </p>

        <h1
          id="product-not-found-heading"
          className="font-heading text-3xl font-semibold text-forest sm:text-4xl"
        >
          We could not find this tea
        </h1>

        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-charcoal/75 sm:text-base">
          {slug
            ? `No tea matching "${slug}" exists in our current collection.`
            : 'The requested tea could not be located in our collection.'}{' '}
          Explore our full pantry or return to the homepage.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            to="/shop"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-forest px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-soft-white transition-colors duration-200 hover:bg-gold hover:text-forest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:w-auto"
          >
            <span>Explore Shop</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>

          <Link
            to="/"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-forest/30 bg-soft-white px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-forest transition-colors duration-200 hover:border-gold hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:w-auto"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Return Home</span>
          </Link>
        </div>
      </section>
    </div>
  )
}

function ProductDetailsView({ product, category, origin, categoryNameById }) {
  const { items: cartItems, addItem } = useCart()
  const variants = useMemo(
    () => (Array.isArray(product.weightVariants) ? product.weightVariants : []),
    [product.weightVariants]
  )
  const defaultVariant = getStartingVariant(variants)
  const [selectedWeight, setSelectedWeight] = useState(
    () => defaultVariant?.weight ?? ''
  )
  const [quantity, setQuantity] = useState(1)
  const [activeImageIndex, setActiveImageIndex] = useState(0)
  const [confirmation, setConfirmation] = useState(null)

  const selectedVariant = useMemo(
    () =>
      variants.find((variant) => variant.weight === selectedWeight) ??
      variants[0] ??
      null,
    [variants, selectedWeight]
  )

  const galleryImages = useMemo(() => {
    if (Array.isArray(product.images) && product.images.length > 0) {
      return product.images.filter(Boolean)
    }
    return product.image ? [product.image] : []
  }, [product.images, product.image])

  const activeImage = galleryImages[activeImageIndex] ?? product.image ?? ''

  const hasStockInfo = typeof product.stock === 'number'
  const isInStock = hasStockInfo ? product.stock > 0 : true
  const maxQuantity = hasStockInfo && product.stock > 0 ? product.stock : 99

  const existingCartQuantity = useMemo(() => {
    if (!selectedVariant) return 0
    const targetKey = getCartItemKey(product.id, selectedVariant.weight)
    return (
      cartItems.find(
        (item) =>
          getCartItemKey(item.productId, item.selectedWeight) === targetKey
      )?.quantity ?? 0
    )
  }, [cartItems, product.id, selectedVariant])

  const remainingAddableStock = hasStockInfo
    ? Math.max(0, product.stock - existingCartQuantity)
    : maxQuantity

  const relatedProducts = useMemo(
    () => getRelatedProducts(product, products, 4),
    [product]
  )

  const brewingItems = useMemo(() => {
    const tips = product.brewingTips
    if (!tips) return []

    const items = []
    if (tips.temperature) {
      items.push({
        id: 'temperature',
        label: 'Water Temperature',
        value: tips.temperature,
        icon: Thermometer,
      })
    }
    if (tips.steepingTime) {
      items.push({
        id: 'steepingTime',
        label: 'Steeping Time',
        value: tips.steepingTime,
        icon: Clock,
      })
    }
    if (tips.quantity) {
      items.push({
        id: 'quantity',
        label: 'Leaf Quantity',
        value: tips.quantity,
        icon: Scale,
      })
    }
    return items
  }, [product.brewingTips])

  const handleSelectWeight = (weight) => {
    setSelectedWeight(weight)
    setConfirmation(null)
  }

  const handleDecreaseQuantity = () => {
    setQuantity((prev) => Math.max(1, prev - 1))
    setConfirmation(null)
  }

  const handleIncreaseQuantity = () => {
    setQuantity((prev) => Math.min(maxQuantity, prev + 1))
    setConfirmation(null)
  }

  const handleAddToCart = () => {
    if (!selectedVariant || !isInStock) return

    if (remainingAddableStock <= 0) {
      setConfirmation({
        type: 'limit',
        name: product.name,
        weight: selectedVariant.weight,
        stock: product.stock,
      })
      return
    }

    const quantityToAdd = Math.min(quantity, remainingAddableStock)
    addItem(product, selectedVariant.weight, quantityToAdd)

    setConfirmation({
      type: 'added',
      name: product.name,
      weight: selectedVariant.weight,
      quantity: quantityToAdd,
      subtotal: selectedVariant.price * quantityToAdd,
      clamped: quantityToAdd < quantity,
    })
  }

  const categoryName = category?.name ?? 'Specialty Tea'

  return (
    <div className="w-full">
      {/* Breadcrumb Strip */}
      <div className="border-b border-sage/30 bg-soft-white/75">
        <nav
          aria-label="Breadcrumb"
          className="mx-auto flex max-w-7xl flex-wrap items-center gap-1.5 px-4 py-3.5 text-xs text-charcoal/70 sm:px-6 lg:px-8"
        >
          <Link
            to="/"
            className="transition-colors hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-sage" aria-hidden="true" />
          <Link
            to="/shop"
            className="transition-colors hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            Shop
          </Link>
          {category && (
            <>
              <ChevronRight className="h-3.5 w-3.5 text-sage" aria-hidden="true" />
              <Link
                to={`/shop?category=${encodeURIComponent(category.slug)}`}
                className="transition-colors hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                {category.name}
              </Link>
            </>
          )}
          <ChevronRight className="h-3.5 w-3.5 text-sage" aria-hidden="true" />
          <span aria-current="page" className="truncate font-medium text-forest">
            {product.name}
          </span>
        </nav>
      </div>

      {/* Main Two-Column Product Showcase */}
      <section
        aria-labelledby="product-title"
        className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-16"
      >
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left Column: Product Gallery */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl border border-sage/35 bg-soft-white shadow-xs">
              <TeaImage
                src={activeImage}
                alt={`${product.name} — ${product.originRegion}, ${product.originCountry}`}
                fallbackTitle={product.name}
                fallbackSubtitle={product.originCountry}
                badgeText={categoryName}
                aspectClass="aspect-[4/3]"
                tone="cream"
              />

              {product.featured && (
                <span className="absolute top-3.5 right-3.5 z-20 inline-flex items-center gap-1 rounded-full border border-gold/40 bg-forest/95 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-gold shadow-xs backdrop-blur-xs">
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                  <span>Featured Harvest</span>
                </span>
              )}
            </div>

            {galleryImages.length > 1 && (
              <div
                role="group"
                aria-label="Product image thumbnails"
                className="mt-4 grid grid-cols-4 gap-3"
              >
                {galleryImages.map((imgSrc, index) => {
                  const isActive = index === activeImageIndex
                  return (
                    <button
                      key={imgSrc}
                      type="button"
                      onClick={() => setActiveImageIndex(index)}
                      aria-label={`View image ${index + 1} of ${product.name}`}
                      aria-pressed={isActive}
                      className={`overflow-hidden rounded-xl border transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
                        isActive
                          ? 'border-gold ring-2 ring-gold/40'
                          : 'border-sage/35 opacity-80 hover:opacity-100'
                      }`}
                    >
                      <TeaImage
                        src={imgSrc}
                        alt={`${product.name} thumbnail ${index + 1}`}
                        fallbackTitle={product.name}
                        aspectClass="aspect-[4/3]"
                        tone="cream"
                      />
                    </button>
                  )
                })}
              </div>
            )}
          </div>

          {/* Right Column: Product Information & Purchase Controls */}
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2.5 text-xs">
              <span className="rounded-full border border-sage/50 bg-soft-white px-3 py-1 font-semibold uppercase tracking-[0.16em] text-forest">
                {categoryName}
              </span>

              {origin ? (
                <Link
                  to={`/origins/${origin.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-sage/40 bg-cream px-3 py-1 text-charcoal/80 transition-colors hover:border-gold hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                >
                  <MapPin className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                  <span>
                    {product.originRegion}, {product.originCountry}
                  </span>
                </Link>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-charcoal/80">
                  <MapPin className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                  <span>
                    {product.originRegion}, {product.originCountry}
                  </span>
                </span>
              )}
            </div>

            <h1
              id="product-title"
              className="mt-4 font-heading text-3xl font-semibold leading-tight tracking-tight text-forest sm:text-4xl lg:text-[2.75rem]"
            >
              {product.name}
            </h1>

            {/* Price & Stock Status */}
            <div className="mt-5 flex flex-wrap items-baseline justify-between gap-4 border-y border-sage/30 py-4">
              <div>
                {selectedVariant ? (
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-heading text-3xl font-semibold text-forest sm:text-4xl">
                      {formatINR(selectedVariant.price)}
                    </span>
                    <span className="text-xs font-medium uppercase tracking-[0.14em] text-charcoal/65">
                      / {selectedVariant.weight}
                    </span>
                  </div>
                ) : (
                  <p className="text-sm font-medium text-charcoal/70">
                    Price currently unavailable
                  </p>
                )}
              </div>

              {hasStockInfo && (
                <div className="inline-flex items-center gap-2 text-xs font-medium">
                  <span
                    aria-hidden="true"
                    className={`h-2 w-2 rounded-full ${
                      isInStock ? 'bg-forest' : 'bg-charcoal/40'
                    }`}
                  />
                  <span className={isInStock ? 'text-forest' : 'text-charcoal/65'}>
                    {isInStock
                      ? `In Stock (${product.stock} available)`
                      : 'Currently Out of Stock'}
                  </span>
                </div>
              )}
            </div>

            <p className="mt-5 text-sm leading-relaxed text-charcoal/85 sm:text-base">
              {product.description}
            </p>

            {/* Weight Variant Selector */}
            <div className="mt-7">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-forest">
                  Select Weight
                </span>
                {selectedVariant && (
                  <span className="text-xs text-charcoal/65">
                    Selected: {selectedVariant.weight}
                  </span>
                )}
              </div>

              {variants.length > 0 ? (
                <div
                  role="radiogroup"
                  aria-label="Weight options"
                  className="grid grid-cols-3 gap-3"
                >
                  {variants.map((variant) => {
                    const isSelected = selectedVariant?.weight === variant.weight
                    return (
                      <button
                        key={variant.weight}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        onClick={() => handleSelectWeight(variant.weight)}
                        className={`flex flex-col items-center justify-center rounded-xl border px-3 py-3 text-center transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
                          isSelected
                            ? 'border-forest bg-forest text-soft-white shadow-xs'
                            : 'border-sage/45 bg-soft-white text-forest hover:border-gold'
                        }`}
                      >
                        <span className="text-sm font-semibold tracking-wide">
                          {variant.weight}
                        </span>
                        <span
                          className={`mt-0.5 text-xs ${
                            isSelected ? 'text-gold' : 'text-charcoal/70'
                          }`}
                        >
                          {formatINR(variant.price)}
                        </span>
                      </button>
                    )
                  })}
                </div>
              ) : (
                <p className="rounded-xl border border-sage/35 bg-soft-white px-4 py-3 text-xs text-charcoal/70">
                  Weight options are not listed for this tea.
                </p>
              )}
            </div>

            {/* Quantity Selector & Add to Cart */}
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-stretch">
              <div className="flex items-center justify-between rounded-full border border-sage/50 bg-soft-white px-2 py-1.5 sm:w-40">
                <button
                  type="button"
                  onClick={handleDecreaseQuantity}
                  disabled={!isInStock || quantity <= 1}
                  aria-label="Decrease quantity"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full text-forest transition-colors hover:bg-cream hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Minus className="h-4 w-4" aria-hidden="true" />
                </button>

                <span
                  aria-live="polite"
                  aria-label={`Quantity ${quantity}`}
                  className="min-w-8 text-center text-sm font-semibold tabular-nums text-forest"
                >
                  {quantity}
                </span>

                <button
                  type="button"
                  onClick={handleIncreaseQuantity}
                  disabled={!isInStock || quantity >= maxQuantity}
                  aria-label="Increase quantity"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full text-forest transition-colors hover:bg-cream hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddToCart}
                disabled={!selectedVariant || !isInStock}
                className="inline-flex flex-1 items-center justify-center gap-2.5 rounded-full bg-forest px-7 py-3.5 text-sm font-medium tracking-[0.08em] text-soft-white transition-colors duration-200 hover:bg-gold hover:text-forest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:cursor-not-allowed disabled:opacity-45"
              >
                <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                <span>
                  {isInStock && selectedVariant
                    ? `Add to Cart · ${formatINR(selectedVariant.price * quantity)}`
                    : 'Unavailable'}
                </span>
              </button>
            </div>

            {confirmation && (
              <div
                role="status"
                aria-live="polite"
                className="mt-4 flex flex-col gap-3 rounded-2xl border border-gold/50 bg-soft-white px-4 py-3.5 text-sm text-forest shadow-xs sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                    aria-hidden="true"
                  />
                  {confirmation.type === 'limit' ? (
                    <p className="text-xs leading-relaxed sm:text-sm">
                      Maximum available stock ({confirmation.stock}) for{' '}
                      <span className="font-semibold">
                        {confirmation.name} ({confirmation.weight})
                      </span>{' '}
                      is already in your bag.
                    </p>
                  ) : (
                    <p className="text-xs leading-relaxed sm:text-sm">
                      Added{' '}
                      <span className="font-semibold">
                        {confirmation.quantity} &times; {confirmation.name}
                      </span>{' '}
                      ({confirmation.weight}) to your bag &mdash;{' '}
                      <span className="font-semibold">
                        {formatINR(confirmation.subtotal)}
                      </span>
                      .
                      {confirmation.clamped
                        ? ' Quantity adjusted to match available stock.'
                        : ''}
                    </p>
                  )}
                </div>

                <div className="flex shrink-0 items-center gap-3">
                  <Link
                    to="/cart"
                    className="rounded-full bg-forest px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-soft-white transition-colors hover:bg-gold hover:text-forest"
                  >
                    View Cart
                  </Link>
                  <Link
                    to="/shop"
                    className="text-xs font-semibold uppercase tracking-[0.14em] text-gold transition-colors hover:text-forest"
                  >
                    Shop
                  </Link>
                </div>
              </div>
            )}

            {/* Structured Product Details & Ingredients */}
            <div className="mt-8 rounded-2xl border border-sage/35 bg-soft-white p-5 sm:p-6">
              <h2 className="mb-4 font-heading text-xl font-semibold text-forest">
                Tasting &amp; Provenance Details
              </h2>

              <dl className="grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
                <div className="flex items-start gap-2.5">
                  <Coffee
                    className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-charcoal/60">
                      Caffeine Level
                    </dt>
                    <dd className="mt-0.5 font-medium text-forest">
                      {product.caffeineLevel}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Package
                    className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-charcoal/60">
                      Format
                    </dt>
                    <dd className="mt-0.5 font-medium text-forest">
                      {product.format}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 sm:col-span-2">
                  <Leaf
                    className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-charcoal/60">
                      Ingredients
                    </dt>
                    <dd className="mt-1 text-charcoal/85">
                      {Array.isArray(product.ingredients) &&
                      product.ingredients.length > 0
                        ? product.ingredients.join(', ')
                        : 'Not specified'}
                    </dd>
                  </div>
                </div>
              </dl>

              {Array.isArray(product.tags) && product.tags.length > 0 && (
                <div className="mt-5 border-t border-sage/25 pt-4">
                  <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-charcoal/60">
                    Notes &amp; Characteristics
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {product.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-sage/45 bg-cream px-3 py-1 text-xs capitalize text-forest"
                      >
                        {tag.replace(/-/g, ' ')}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Brewing Guide Section */}
      {brewingItems.length > 0 && (
        <section
          aria-labelledby="brewing-guide-heading"
          className="border-y border-sage/30 bg-soft-white/75 py-14 sm:py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeader
              id="brewing-guide-heading"
              eyebrow="Preparation Ritual"
              title="Brewing Guide"
              subtitle={`Recommended steeping parameters for ${product.name}.`}
            />

            <div
              className={`mx-auto grid max-w-4xl grid-cols-1 gap-5 ${
                brewingItems.length === 2
                  ? 'sm:grid-cols-2'
                  : brewingItems.length >= 3
                    ? 'sm:grid-cols-3'
                    : ''
              }`}
            >
              {brewingItems.map((item) => {
                const IconComponent = item.icon
                return (
                  <div
                    key={item.id}
                    className="flex flex-col items-center rounded-2xl border border-sage/35 bg-soft-white p-6 text-center shadow-xs"
                  >
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full border border-sage/50 bg-cream text-forest">
                      <IconComponent
                        className="h-5 w-5 text-gold"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-charcoal/65">
                      {item.label}
                    </p>
                    <p className="mt-1.5 font-heading text-2xl font-semibold text-forest">
                      {item.value}
                    </p>
                  </div>
                )
              })}
            </div>
          </div>
        </section>
      )}

      {/* Related Teas Section */}
      {relatedProducts.length > 0 && (
        <section
          aria-labelledby="related-teas-heading"
          className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
        >
          <SectionHeader
            id="related-teas-heading"
            eyebrow="Curated Pairings"
            title="Related Teas"
            subtitle="Explore companion harvests from the same collection or tea-growing origin."
            align="left"
            action={
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-forest transition-colors hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
              >
                <span>View Full Collection</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            }
          />

          <div className="grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 sm:gap-6 lg:grid-cols-4">
            {relatedProducts.map((related) => (
              <ProductCard
                key={related.id}
                product={related}
                categoryName={
                  categoryNameById[related.categoryId] ?? 'Specialty Tea'
                }
                showFeaturedBadge
              />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}

function ProductDetails() {
  const { slug } = useParams()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [slug])

  const categoryNameById = useMemo(
    () =>
      categories.reduce((acc, category) => {
        acc[category.id] = category.name
        return acc
      }, {}),
    []
  )

  const product = useMemo(() => getProductBySlug(products, slug), [slug])

  if (!product) {
    return <ProductNotFound slug={slug} />
  }

  const category =
    categories.find((item) => item.id === product.categoryId) ?? null
  const origin =
    origins.find(
      (item) =>
        item.country.toLowerCase() === product.originCountry.toLowerCase()
    ) ?? null

  return (
    <ProductDetailsView
      key={product.slug}
      product={product}
      category={category}
      origin={origin}
      categoryNameById={categoryNameById}
    />
  )
}

export default ProductDetails
