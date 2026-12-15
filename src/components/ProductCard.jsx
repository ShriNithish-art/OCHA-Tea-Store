import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Check, MapPin, ShoppingBag, Sparkles } from 'lucide-react'
import TeaImage from './TeaImage'
import { useCart } from '../hooks/useCart'
import { formatINR, getStartingVariant } from '../utils/formatters'

function ProductCard({ product, categoryName, showFeaturedBadge = false }) {
  const { items, addItem } = useCart()
  const [justAdded, setJustAdded] = useState(false)
  const timerRef = useRef(null)

  const startingVariant = getStartingVariant(product.weightVariants)
  const startingPrice = startingVariant ? formatINR(startingVariant.price) : ''
  const startingWeight = startingVariant?.weight ?? '100g'
  const productUrl = `/product/${product.slug}`

  const stock = typeof product.stock === 'number' ? product.stock : 0
  const inCartQty =
    items.find(
      (item) =>
        item.productId === product.id && item.selectedWeight === startingWeight
    )?.quantity ?? 0
  const canAddMore = Boolean(startingVariant) && stock > 0 && inCartQty < stock

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current)
      }
    }
  }, [])

  const handleQuickAdd = () => {
    if (!canAddMore) return
    addItem(product, startingWeight, 1)
    setJustAdded(true)
    if (timerRef.current) {
      clearTimeout(timerRef.current)
    }
    timerRef.current = setTimeout(() => {
      setJustAdded(false)
    }, 1500)
  }

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-sage/35 bg-soft-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-gold/70 hover:shadow-md">
      <Link
        to={productUrl}
        aria-label={`View details for ${product.name}`}
        className="relative block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
      >
        <TeaImage
          src={product.image}
          alt={`${product.name} from ${product.originRegion}, ${product.originCountry}`}
          fallbackTitle={product.name}
          fallbackSubtitle={product.originCountry}
          badgeText={categoryName}
          aspectClass="aspect-[4/3]"
          tone="cream"
          imgClassName="group-hover:scale-105"
        />

        {showFeaturedBadge && product.featured && (
          <span className="absolute top-3 right-3 z-20 inline-flex items-center gap-1 rounded-full border border-gold/40 bg-forest/95 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-gold shadow-xs backdrop-blur-xs">
            <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
            <span>Featured</span>
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-3.5 sm:p-5">
        <Link
          to={productUrl}
          className="block flex-1 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
        >
          <div className="mb-1.5 flex items-center gap-1.5 text-[11px] text-charcoal/70 sm:text-xs">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
            <span className="truncate">
              {product.originRegion}, {product.originCountry}
            </span>
          </div>

          <h3 className="font-heading text-lg font-semibold leading-snug text-forest transition-colors duration-200 group-hover:text-gold sm:text-xl">
            {product.name}
          </h3>

          <p className="mb-4 mt-1.5 line-clamp-2 text-xs leading-relaxed text-charcoal/70 sm:mb-5 sm:mt-2 sm:text-sm">
            {product.description}
          </p>
        </Link>

        <div className="mt-auto flex flex-col gap-2.5 border-t border-sage/25 pt-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:pt-4">
          <div>
            <p className="text-[10px] uppercase tracking-[0.14em] text-charcoal/60 sm:text-[11px]">
              From ({startingWeight})
            </p>
            <p className="font-heading text-lg font-semibold text-forest sm:text-xl">
              {startingPrice}
            </p>
          </div>

          <button
            type="button"
            onClick={handleQuickAdd}
            disabled={!canAddMore}
            aria-label={
              stock <= 0
                ? `${product.name} is out of stock`
                : !canAddMore
                  ? `Maximum stock of ${product.name} already in cart`
                  : `Add ${product.name} (${startingWeight}) to cart`
            }
            className={`inline-flex w-full items-center justify-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-medium tracking-[0.06em] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto sm:px-4 ${
              justAdded
                ? 'bg-gold text-forest'
                : 'bg-forest text-soft-white hover:bg-gold hover:text-forest'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Added</span>
              </>
            ) : (
              <>
                <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{stock <= 0 ? 'Out of Stock' : 'Add to Cart'}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  )
}

export default ProductCard
