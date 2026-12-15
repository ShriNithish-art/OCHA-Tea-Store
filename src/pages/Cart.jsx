import { Link } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  Leaf,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
} from 'lucide-react'
import { useCart } from '../hooks/useCart'
import TeaImage from '../components/TeaImage'
import { formatINR } from '../utils/formatters'
import { getCartItemKey } from '../utils/cartHelpers'

function EmptyCartState() {
  return (
    <div className="flex flex-1 items-center justify-center px-4 py-16 sm:px-6 lg:px-8">
      <section
        aria-labelledby="empty-cart-heading"
        className="w-full max-w-xl rounded-2xl border border-sage/40 bg-soft-white px-6 py-14 text-center shadow-xs sm:px-12"
      >
        <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full border border-sage/50 bg-cream text-forest">
          <ShoppingBag className="h-6 w-6 text-gold" strokeWidth={1.6} aria-hidden="true" />
        </div>

        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.22em] text-gold">
          OCHA &mdash; Your Pantry Selection
        </p>

        <h1
          id="empty-cart-heading"
          className="font-heading text-3xl font-semibold text-forest sm:text-4xl"
        >
          Your Tea Bag is Empty
        </h1>

        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-charcoal/75 sm:text-base">
          Discover single-origin green, black, white, and oolong harvests
          alongside calming botanical infusions to begin curating your ritual.
        </p>

        <Link
          to="/shop"
          className="mt-8 inline-flex items-center justify-center gap-2.5 rounded-full bg-forest px-7 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-soft-white transition-colors duration-200 hover:bg-gold hover:text-forest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
        >
          <span>Continue Shopping</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </section>
    </div>
  )
}

function Cart() {
  const {
    items,
    totalQuantity,
    subtotal,
    grandTotal,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart()

  if (items.length === 0) {
    return <EmptyCartState />
  }

  return (
    <div className="w-full">
      {/* Header */}
      <section
        aria-labelledby="cart-heading"
        className="border-b border-sage/30 bg-gradient-to-b from-soft-white via-cream to-cream"
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-10 sm:flex-row sm:items-end sm:justify-between sm:px-6 sm:py-12 lg:px-8">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.24em] text-gold">
              Your Curated Selection
            </p>
            <h1
              id="cart-heading"
              className="font-heading text-4xl font-semibold tracking-tight text-forest sm:text-5xl"
            >
              Shopping Cart
            </h1>
            <p className="mt-2 text-sm text-charcoal/75">
              {totalQuantity} {totalQuantity === 1 ? 'item' : 'items'} across{' '}
              {items.length} {items.length === 1 ? 'selection' : 'selections'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 rounded-full border border-sage/50 bg-soft-white px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-forest transition-colors hover:border-gold hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Continue Shopping</span>
            </Link>

            <button
              type="button"
              onClick={clearCart}
              className="inline-flex items-center gap-2 rounded-full border border-sage/50 bg-cream px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-charcoal/80 transition-colors hover:border-forest hover:bg-forest hover:text-soft-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Clear Cart</span>
            </button>
          </div>
        </div>
      </section>

      {/* Main Two-Column Cart Layout */}
      <section
        aria-label="Cart items and order summary"
        className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8"
      >
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Cart Items */}
          <div className="space-y-4 lg:col-span-8">
            {items.map((item) => {
              const key = getCartItemKey(item.productId, item.selectedWeight)
              const productUrl = `/product/${item.slug}`
              const maxQty =
                typeof item.stock === 'number' && item.stock > 0
                  ? item.stock
                  : 1
              const itemSubtotal = item.unitPrice * item.quantity

              return (
                <article
                  key={key}
                  className="flex flex-col gap-4 rounded-2xl border border-sage/35 bg-soft-white p-4 shadow-xs sm:flex-row sm:items-center sm:gap-6 sm:p-5"
                >
                  <Link
                    to={productUrl}
                    aria-label={`View ${item.name}`}
                    className="block w-full shrink-0 overflow-hidden rounded-xl border border-sage/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:w-32 md:w-36"
                  >
                    <TeaImage
                      src={item.image}
                      alt={item.name}
                      fallbackTitle={item.name}
                      aspectClass="aspect-[4/3]"
                      tone="cream"
                      imgClassName="hover:scale-105"
                    />
                  </Link>

                  <div className="flex min-w-0 flex-1 flex-col gap-3">
                    <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                      <div className="min-w-0">
                        <Link
                          to={productUrl}
                          className="font-heading text-xl font-semibold leading-snug text-forest transition-colors hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:text-2xl"
                        >
                          {item.name}
                        </Link>

                        <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs text-charcoal/75">
                          <span className="rounded-full border border-sage/45 bg-cream px-2.5 py-0.5 font-medium text-forest">
                            {item.selectedWeight}
                          </span>
                          <span>{formatINR(item.unitPrice)} / pack</span>
                        </div>
                      </div>

                      <div className="sm:text-right">
                        <p className="text-[11px] uppercase tracking-[0.14em] text-charcoal/55">
                          Subtotal
                        </p>
                        <p className="font-heading text-xl font-semibold text-forest sm:text-2xl">
                          {formatINR(itemSubtotal)}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-sage/25 pt-3">
                      <div className="flex items-center gap-3">
                        <div className="flex items-center rounded-full border border-sage/45 bg-cream/65 px-1.5 py-1">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(
                                item.productId,
                                item.selectedWeight,
                                item.quantity - 1
                              )
                            }
                            disabled={item.quantity <= 1}
                            aria-label={`Decrease quantity of ${item.name} (${item.selectedWeight})`}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-forest transition-colors hover:bg-soft-white hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:cursor-not-allowed disabled:opacity-40"
                          >
                            <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>

                          <span
                            aria-live="polite"
                            aria-label={`Quantity ${item.quantity}`}
                            className="min-w-8 text-center text-sm font-semibold tabular-nums text-forest"
                          >
                            {item.quantity}
                          </span>

                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(
                                item.productId,
                                item.selectedWeight,
                                item.quantity + 1
                              )
                            }
                            disabled={item.quantity >= maxQty}
                            aria-label={`Increase quantity of ${item.name} (${item.selectedWeight})`}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-forest transition-colors hover:bg-soft-white hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:cursor-not-allowed disabled:opacity-40"
                          >
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>

                        {item.quantity >= maxQty && (
                          <span className="text-[11px] font-medium text-gold">
                            Max stock ({maxQty})
                          </span>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          removeItem(item.productId, item.selectedWeight)
                        }
                        aria-label={`Remove ${item.name} (${item.selectedWeight}) from cart`}
                        className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-charcoal/70 transition-colors hover:bg-cream hover:text-forest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                      >
                        <Trash2 className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                        <span>Remove</span>
                      </button>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>

          {/* Right Column: Order Summary */}
          <aside
            aria-label="Order summary"
            className="rounded-2xl border border-sage/35 bg-soft-white p-6 shadow-xs lg:sticky lg:top-24 lg:col-span-4"
          >
            <div className="flex items-center gap-2 border-b border-sage/25 pb-4">
              <Leaf className="h-4 w-4 text-gold" aria-hidden="true" />
              <h2 className="font-heading text-2xl font-semibold text-forest">
                Order Summary
              </h2>
            </div>

            <dl className="mt-5 space-y-3.5 text-sm">
              <div className="flex items-center justify-between gap-3">
                <dt className="text-charcoal/75">
                  Subtotal ({totalQuantity}{' '}
                  {totalQuantity === 1 ? 'item' : 'items'})
                </dt>
                <dd className="font-semibold text-forest">
                  {formatINR(subtotal)}
                </dd>
              </div>

              <div className="flex items-center justify-between gap-3">
                <dt className="text-charcoal/75">Shipping</dt>
                <dd className="text-xs font-medium text-charcoal/65">
                  Calculated at checkout
                </dd>
              </div>

              <div className="flex items-baseline justify-between gap-3 border-t border-sage/30 pt-4">
                <dt className="font-heading text-xl font-semibold text-forest">
                  Grand Total
                </dt>
                <dd className="font-heading text-2xl font-semibold text-forest">
                  {formatINR(grandTotal)}
                </dd>
              </div>
            </dl>

            <div className="mt-6 space-y-3">
              <Link
                to="/checkout"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-forest px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-soft-white transition-colors duration-200 hover:bg-gold hover:text-forest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>

              <Link
                to="/shop"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-sage/50 bg-cream px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-forest transition-colors hover:border-gold hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                <span>Continue Shopping</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            <p className="mt-4 text-center text-[11px] leading-relaxed text-charcoal/60">
              Demonstration INR prices. Shipping rates are not yet configured.
            </p>
          </aside>
        </div>
      </section>
    </div>
  )
}

export default Cart
