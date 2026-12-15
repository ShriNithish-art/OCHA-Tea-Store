import { useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Leaf,
  MapPin,
  Receipt,
} from 'lucide-react'
import TeaImage from '../components/TeaImage'
import OrderStatusBadge from '../components/OrderStatusBadge'
import { formatINR, formatOrderDate } from '../utils/formatters'
import { getCartItemKey } from '../utils/cartHelpers'
import { getAllOrders, getOrderById } from '../utils/orderHelpers'

function OrderNotFound({ orderId }) {
  return (
    <div className="flex flex-1 items-center justify-center px-4 py-16 sm:px-6 lg:px-8">
      <section
        aria-labelledby="order-not-found-heading"
        className="w-full max-w-xl rounded-2xl border border-sage/40 bg-soft-white px-6 py-14 text-center shadow-xs sm:px-12"
      >
        <div className="mx-auto mb-6 flex h-12 w-12 items-center justify-center rounded-full border border-sage/50 bg-cream text-forest">
          <Leaf className="h-5 w-5 text-gold" aria-hidden="true" />
        </div>

        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.22em] text-gold">
          Order Not Found
        </p>

        <h1
          id="order-not-found-heading"
          className="font-heading text-3xl font-semibold text-forest sm:text-4xl"
        >
          We could not locate this order
        </h1>

        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-charcoal/75 sm:text-base">
          {orderId
            ? `No saved order matching "${orderId}" was found in this browser.`
            : 'No order identifier was provided.'}{' '}
          Explore our tea collection or return to the homepage.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            to="/shop"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-forest px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-soft-white transition-colors duration-200 hover:bg-gold hover:text-forest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:w-auto"
          >
            <span>Continue Shopping</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>

          <Link
            to="/"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-forest/30 bg-soft-white px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-forest transition-colors duration-200 hover:border-gold hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:w-auto"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
        </div>
      </section>
    </div>
  )
}

function OrderSuccess() {
  const { orderId } = useParams()

  const order = useMemo(() => getOrderById(orderId), [orderId])
  const previousOrders = useMemo(
    () =>
      getAllOrders()
        .filter((item) => item.id !== order?.id)
        .slice(0, 4),
    [order]
  )

  if (!order) {
    return <OrderNotFound orderId={orderId} />
  }

  const formattedDate = formatOrderDate(order.createdAt)
  const { customer, deliveryAddress } = order

  return (
    <div className="w-full">
      {/* Confirmation Banner */}
      <section
        aria-labelledby="order-success-heading"
        className="border-b border-sage/30 bg-gradient-to-b from-soft-white via-cream to-cream"
      >
        <div className="mx-auto max-w-4xl px-4 py-12 text-center sm:px-6 sm:py-16 lg:px-8">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-gold/45 bg-forest text-gold shadow-xs">
            <CheckCircle2 className="h-8 w-8" strokeWidth={1.6} aria-hidden="true" />
          </div>

          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.24em] text-gold">
            Order Confirmed
          </p>

          <h1
            id="order-success-heading"
            className="font-heading text-4xl font-semibold tracking-tight text-forest sm:text-5xl"
          >
            Your tea journey begins!
          </h1>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-charcoal/80 sm:text-base">
            Thank you, {customer.fullName}. Your order has been recorded and
            your hand-selected leaves are ready for preparation.
          </p>

          <div className="mt-7 inline-flex flex-wrap items-center justify-center gap-3 rounded-2xl border border-sage/45 bg-soft-white px-5 py-3 text-xs shadow-xs">
            <span className="inline-flex items-center gap-1.5 font-semibold text-forest">
              <Receipt className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
              <span>Ref: {order.orderReference}</span>
            </span>
            <span className="text-sage" aria-hidden="true">
              &bull;
            </span>
            <span className="inline-flex items-center gap-1.5 text-charcoal/75">
              <Calendar className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
              <span>{formattedDate}</span>
            </span>
            <span className="text-sage" aria-hidden="true">
              &bull;
            </span>
            <OrderStatusBadge status={order.status} />
          </div>
        </div>
      </section>

      {/* Order Snapshot Details */}
      <section
        aria-label="Confirmed order details"
        className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8"
      >
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Purchased Items */}
          <div className="rounded-2xl border border-sage/35 bg-soft-white p-5 shadow-xs sm:p-7 lg:col-span-7">
            <h2 className="border-b border-sage/25 pb-3 font-heading text-2xl font-semibold text-forest">
              Purchased Teas ({order.totalItemCount})
            </h2>

            <ul className="divide-y divide-sage/25">
              {order.items.map((item) => {
                const key = getCartItemKey(item.productId, item.selectedWeight)
                return (
                  <li key={key} className="flex items-center gap-4 py-4">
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
                      <Link
                        to={`/product/${item.slug}`}
                        className="font-heading text-lg font-semibold text-forest transition-colors hover:text-gold sm:text-xl"
                      >
                        {item.name}
                      </Link>
                      <p className="mt-0.5 text-xs text-charcoal/70">
                        {item.selectedWeight} &times; {item.quantity} &middot;{' '}
                        {formatINR(item.unitPrice)} each
                      </p>
                    </div>

                    <p className="shrink-0 font-heading text-lg font-semibold text-forest sm:text-xl">
                      {formatINR(item.subtotal)}
                    </p>
                  </li>
                )
              })}
            </ul>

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
                  Final Order Total
                </dt>
                <dd className="font-heading text-2xl font-semibold text-forest">
                  {formatINR(order.finalTotal)}
                </dd>
              </div>
            </dl>
          </div>

          {/* Delivery & Customer Summary */}
          <aside className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-sage/35 bg-soft-white p-5 shadow-xs sm:p-6">
              <div className="flex items-center gap-2 border-b border-sage/25 pb-3">
                <MapPin className="h-4 w-4 text-gold" aria-hidden="true" />
                <h2 className="font-heading text-2xl font-semibold text-forest">
                  Delivery Details
                </h2>
              </div>

              <div className="mt-4 space-y-2 text-sm text-charcoal/85">
                <p className="font-semibold text-forest">
                  {customer.fullName}
                </p>
                <p>{customer.phone}</p>
                <p>{customer.email}</p>

                <address className="pt-2 not-italic leading-relaxed text-charcoal/80">
                  {deliveryAddress.houseNumber}, {deliveryAddress.streetAddress}
                  <br />
                  {deliveryAddress.city}, {deliveryAddress.state} &ndash;{' '}
                  {deliveryAddress.pinCode}
                </address>

                {deliveryAddress.deliveryInstructions && (
                  <p className="mt-3 rounded-xl border border-sage/35 bg-cream/65 px-3.5 py-2.5 text-xs text-charcoal/80">
                    <span className="font-semibold text-forest">Note:</span>{' '}
                    {deliveryAddress.deliveryInstructions}
                  </p>
                )}

                {order.paymentMethod && (
                  <p className="pt-2 text-xs text-charcoal/65">
                    Payment: {order.paymentMethod}
                  </p>
                )}
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <Link
                to="/orders"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-forest px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-soft-white transition-colors duration-200 hover:bg-gold hover:text-forest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                <span>View My Orders</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>

              <Link
                to="/shop"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-sage/50 bg-cream px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-forest transition-colors duration-200 hover:border-gold hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                <span>Continue Shopping</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>

              <Link
                to="/"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-sage/50 bg-soft-white px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-forest transition-colors duration-200 hover:border-gold hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Back to Home</span>
              </Link>
            </div>
          </aside>
        </div>

        {/* Previous Saved Orders (if any) */}
        {previousOrders.length > 0 && (
          <div className="mt-12 rounded-2xl border border-sage/35 bg-soft-white p-5 shadow-xs sm:p-7">
            <h2 className="mb-4 font-heading text-2xl font-semibold text-forest">
              Previous Orders on This Device
            </h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {previousOrders.map((prev) => (
                <Link
                  key={prev.id}
                  to={`/order-success/${prev.id}`}
                  className="flex items-center justify-between gap-3 rounded-xl border border-sage/35 bg-cream/55 px-4 py-3 text-sm transition-colors hover:border-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                >
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-forest">
                      {prev.orderReference}
                    </p>
                    <p className="text-xs text-charcoal/65">
                      {formatOrderDate(prev.createdAt)} &middot;{' '}
                      {prev.totalItemCount}{' '}
                      {prev.totalItemCount === 1 ? 'item' : 'items'}
                    </p>
                  </div>
                  <span className="shrink-0 font-heading text-lg font-semibold text-forest">
                    {formatINR(prev.finalTotal)}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  )
}

export default OrderSuccess
