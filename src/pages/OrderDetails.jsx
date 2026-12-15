import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Leaf,
  MapPin,
  Receipt,
  RefreshCw,
} from 'lucide-react'
import products from '../data/products.json'
import { useCart } from '../hooks/useCart'
import TeaImage from '../components/TeaImage'
import OrderStatusBadge from '../components/OrderStatusBadge'
import OrderTimeline from '../components/OrderTimeline'
import { formatINR, formatOrderDate } from '../utils/formatters'
import { getCartItemKey } from '../utils/cartHelpers'
import { getOrderById, prepareReorderItems } from '../utils/orderHelpers'

function OrderDetailsNotFound({ orderId }) {
  return (
    <div className="flex flex-1 items-center justify-center px-4 py-16 sm:px-6 lg:px-8">
      <section
        aria-labelledby="order-details-not-found-heading"
        className="w-full max-w-xl rounded-2xl border border-sage/40 bg-soft-white px-6 py-14 text-center shadow-xs sm:px-12"
      >
        <div className="mx-auto mb-6 flex h-12 w-12 items-center justify-center rounded-full border border-sage/50 bg-cream text-forest">
          <Leaf className="h-5 w-5 text-gold" aria-hidden="true" />
        </div>

        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.22em] text-gold">
          Order Not Found
        </p>

        <h1
          id="order-details-not-found-heading"
          className="font-heading text-3xl font-semibold text-forest sm:text-4xl"
        >
          We could not find this order
        </h1>

        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-charcoal/75 sm:text-base">
          {orderId
            ? `No saved order matching "${orderId}" exists in your local order history.`
            : 'No order identifier was provided.'}
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            to="/orders"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-forest px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-soft-white transition-colors duration-200 hover:bg-gold hover:text-forest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:w-auto"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to My Orders</span>
          </Link>

          <Link
            to="/shop"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-forest/30 bg-soft-white px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-forest transition-colors duration-200 hover:border-gold hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:w-auto"
          >
            <span>Continue Shopping</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  )
}

function OrderDetails() {
  const { orderId } = useParams()
  const { items: cartItems, addItem } = useCart()
  const [reorderResult, setReorderResult] = useState(null)

  const order = useMemo(() => getOrderById(orderId), [orderId])

  if (!order) {
    return <OrderDetailsNotFound orderId={orderId} />
  }

  const handleReorder = () => {
    const result = prepareReorderItems(order.items, products, cartItems)

    for (const entry of result.added) {
      addItem(entry.product, entry.selectedWeight, entry.quantity)
    }

    setReorderResult(result)
  }

  const { customer, deliveryAddress } = order

  return (
    <div className="w-full">
      {/* Header */}
      <section
        aria-labelledby="order-details-heading"
        className="border-b border-sage/30 bg-gradient-to-b from-soft-white via-cream to-cream"
      >
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
          <Link
            to="/orders"
            className="mb-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-forest transition-colors hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to My Orders</span>
          </Link>

          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <h1
                  id="order-details-heading"
                  className="inline-flex items-center gap-2.5 font-heading text-3xl font-semibold tracking-tight text-forest sm:text-4xl lg:text-5xl"
                >
                  <Receipt className="h-6 w-6 text-gold" aria-hidden="true" />
                  <span>{order.orderReference}</span>
                </h1>

                <OrderStatusBadge status={order.status} />
              </div>

              <p className="mt-2.5 inline-flex items-center gap-2 text-sm text-charcoal/75">
                <Calendar className="h-4 w-4 text-gold" aria-hidden="true" />
                <span>Placed on {formatOrderDate(order.createdAt)}</span>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleReorder}
                disabled={order.items.length === 0}
                className="inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-soft-white transition-colors duration-200 hover:bg-gold hover:text-forest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:cursor-not-allowed disabled:opacity-50"
              >
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reorder Items</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        {/* Reorder Feedback Summary */}
        {reorderResult && (
          <section
            role="status"
            aria-live="polite"
            className="rounded-2xl border border-gold/50 bg-soft-white p-5 shadow-xs sm:p-6"
          >
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
              <div className="space-y-3">
                {reorderResult.added.length > 0 && (
                  <div className="flex items-start gap-2.5 text-forest">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                      aria-hidden="true"
                    />
                    <div className="text-sm">
                      <p className="font-semibold">
                        Added {reorderResult.added.length}{' '}
                        {reorderResult.added.length === 1 ? 'item' : 'items'} to
                        your shopping bag at current catalogue prices:
                      </p>
                      <ul className="mt-1.5 list-disc space-y-1 pl-5 text-xs text-charcoal/80">
                        {reorderResult.added.map((entry) => (
                          <li
                            key={getCartItemKey(
                              entry.product.id,
                              entry.selectedWeight
                            )}
                          >
                            {entry.quantity} &times; {entry.product.name} (
                            {entry.selectedWeight}) &mdash;{' '}
                            {formatINR(entry.currentUnitPrice)} each
                            {entry.clamped
                              ? ` (adjusted from ${entry.requestedQuantity} due to available stock)`
                              : ''}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

                {reorderResult.unavailable.length > 0 && (
                  <div className="flex items-start gap-2.5 text-charcoal">
                    <AlertTriangle
                      className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                      aria-hidden="true"
                    />
                    <div className="text-sm">
                      <p className="font-semibold text-forest">
                        Unable to reorder {reorderResult.unavailable.length}{' '}
                        {reorderResult.unavailable.length === 1
                          ? 'item'
                          : 'items'}
                        :
                      </p>
                      <ul className="mt-1.5 list-disc space-y-1 pl-5 text-xs text-charcoal/80">
                        {reorderResult.unavailable.map((missing, idx) => (
                          <li key={`${missing.name}-${idx}`}>
                            <span className="font-medium text-forest">
                              {missing.name}
                              {missing.selectedWeight
                                ? ` (${missing.selectedWeight})`
                                : ''}
                              :
                            </span>{' '}
                            {missing.reason}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>

              {reorderResult.added.length > 0 && (
                <Link
                  to="/cart"
                  className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full bg-forest px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-soft-white transition-colors hover:bg-gold hover:text-forest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                >
                  <span>View Cart</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              )}
            </div>
          </section>
        )}

        {/* Order Tracking Timeline */}
        <OrderTimeline status={order.status} createdAt={order.createdAt} />

        {/* Two-Column Snapshot Layout */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Purchased Items Snapshot */}
          <div className="rounded-2xl border border-sage/35 bg-soft-white p-5 shadow-xs sm:p-7 lg:col-span-7">
            <div className="flex items-center justify-between border-b border-sage/25 pb-3">
              <h2 className="font-heading text-2xl font-semibold text-forest">
                Purchased Teas ({order.totalItemCount})
              </h2>
              <span className="text-xs text-charcoal/60">
                Snapshot prices at purchase
              </span>
            </div>

            {order.items.length > 0 ? (
              <ul className="divide-y divide-sage/25">
                {order.items.map((item) => {
                  const key = getCartItemKey(
                    item.productId,
                    item.selectedWeight
                  )
                  const itemSubtotal =
                    typeof item.subtotal === 'number'
                      ? item.subtotal
                      : item.unitPrice * item.quantity

                  return (
                    <li
                      key={key}
                      className="flex flex-col gap-4 py-4 sm:flex-row sm:items-center"
                    >
                      <div className="flex min-w-0 flex-1 items-center gap-4">
                        <Link
                          to={`/product/${item.slug}`}
                          className="block w-20 shrink-0 overflow-hidden rounded-xl border border-sage/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                        >
                          <TeaImage
                            src={item.image}
                            alt={item.name}
                            fallbackTitle={item.name}
                            aspectClass="aspect-[4/3]"
                            tone="cream"
                          />
                        </Link>

                        <div className="min-w-0 flex-1">
                          {item.slug ? (
                            <Link
                              to={`/product/${item.slug}`}
                              className="font-heading text-lg font-semibold text-forest transition-colors hover:text-gold sm:text-xl"
                            >
                              {item.name}
                            </Link>
                          ) : (
                            <p className="font-heading text-lg font-semibold text-forest sm:text-xl">
                              {item.name}
                            </p>
                          )}

                          <p className="mt-1 text-xs text-charcoal/70">
                            {item.selectedWeight || 'Standard'} &middot; Qty:{' '}
                            {item.quantity} &middot;{' '}
                            {formatINR(item.unitPrice)} each
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between border-t border-sage/15 pt-2 sm:block sm:border-t-0 sm:pt-0 sm:text-right">
                        <span className="text-[11px] uppercase tracking-[0.14em] text-charcoal/55 sm:hidden">
                          Item Subtotal
                        </span>
                        <p className="font-heading text-lg font-semibold text-forest sm:text-xl">
                          {formatINR(itemSubtotal)}
                        </p>
                      </div>
                    </li>
                  )
                })}
              </ul>
            ) : (
              <p className="py-6 text-sm text-charcoal/70">
                No line items were found in this order record.
              </p>
            )}

            <dl className="mt-3 space-y-2.5 border-t border-sage/30 pt-4 text-sm">
              <div className="flex items-center justify-between gap-3">
                <dt className="text-charcoal/75">Order Subtotal</dt>
                <dd className="font-semibold text-forest">
                  {formatINR(order.orderSubtotal)}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="text-charcoal/75">Shipping</dt>
                <dd className="text-xs font-medium text-charcoal/65">
                  {order.shippingStatus}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-3 border-t border-sage/30 pt-3">
                <dt className="font-heading text-xl font-semibold text-forest">
                  Final Total
                </dt>
                <dd className="font-heading text-2xl font-semibold text-forest">
                  {formatINR(order.finalTotal)}
                </dd>
              </div>
            </dl>
          </div>

          {/* Customer & Address Snapshot */}
          <aside className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-sage/35 bg-soft-white p-5 shadow-xs sm:p-6">
              <div className="flex items-center gap-2 border-b border-sage/25 pb-3">
                <MapPin className="h-4 w-4 text-gold" aria-hidden="true" />
                <h2 className="font-heading text-2xl font-semibold text-forest">
                  Customer &amp; Delivery Address
                </h2>
              </div>

              <dl className="mt-4 space-y-3 text-sm text-charcoal/85">
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-charcoal/55">
                    Customer Name
                  </dt>
                  <dd className="mt-0.5 font-semibold text-forest">
                    {customer.fullName || 'Not specified'}
                  </dd>
                </div>

                {customer.email && (
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-charcoal/55">
                      Email
                    </dt>
                    <dd className="mt-0.5">{customer.email}</dd>
                  </div>
                )}

                {customer.phone && (
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-charcoal/55">
                      Phone
                    </dt>
                    <dd className="mt-0.5">{customer.phone}</dd>
                  </div>
                )}

                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-charcoal/55">
                    Delivery Address
                  </dt>
                  <dd className="mt-0.5 leading-relaxed">
                    {[
                      deliveryAddress.houseNumber,
                      deliveryAddress.streetAddress,
                    ]
                      .filter(Boolean)
                      .join(', ')}
                    <br />
                    {[deliveryAddress.city, deliveryAddress.state]
                      .filter(Boolean)
                      .join(', ')}
                    {deliveryAddress.pinCode
                      ? ` – ${deliveryAddress.pinCode}`
                      : ''}
                  </dd>
                </div>

                {deliveryAddress.deliveryInstructions && (
                  <div className="rounded-xl border border-sage/35 bg-cream/65 px-3.5 py-2.5 text-xs">
                    <span className="font-semibold text-forest">
                      Delivery Instructions:
                    </span>{' '}
                    {deliveryAddress.deliveryInstructions}
                  </div>
                )}

                {order.paymentMethod && (
                  <div className="border-t border-sage/25 pt-3 text-xs text-charcoal/65">
                    Payment Method: {order.paymentMethod}
                  </div>
                )}
              </dl>
            </div>

            <div className="flex flex-col gap-3">
              <Link
                to="/orders"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-sage/50 bg-soft-white px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-forest transition-colors duration-200 hover:border-gold hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Back to My Orders</span>
              </Link>

              <Link
                to="/shop"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-sage/50 bg-cream px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-forest transition-colors duration-200 hover:border-gold hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                <span>Continue Shopping</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}

export default OrderDetails
