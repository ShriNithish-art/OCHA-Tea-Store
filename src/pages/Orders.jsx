import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Calendar, Package, Receipt } from 'lucide-react'
import TeaImage from '../components/TeaImage'
import OrderStatusBadge from '../components/OrderStatusBadge'
import { formatINR, formatOrderDate } from '../utils/formatters'
import { getCartItemKey } from '../utils/cartHelpers'
import { getAllOrders } from '../utils/orderHelpers'

function EmptyOrdersState() {
  return (
    <div className="flex flex-1 items-center justify-center px-4 py-16 sm:px-6 lg:px-8">
      <section
        aria-labelledby="empty-orders-heading"
        className="w-full max-w-xl rounded-2xl border border-sage/40 bg-soft-white px-6 py-14 text-center shadow-xs sm:px-12"
      >
        <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full border border-sage/50 bg-cream text-forest">
          <Package className="h-6 w-6 text-gold" strokeWidth={1.6} aria-hidden="true" />
        </div>

        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.22em] text-gold">
          OCHA &mdash; Order History
        </p>

        <h1
          id="empty-orders-heading"
          className="font-heading text-3xl font-semibold text-forest sm:text-4xl"
        >
          No Previous Orders Yet
        </h1>

        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-charcoal/75 sm:text-base">
          Orders you place on this device will appear here with complete
          tasting snapshots, tracking progress, and one-click reordering.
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

function Orders() {
  const orders = useMemo(() => getAllOrders(), [])

  if (orders.length === 0) {
    return <EmptyOrdersState />
  }

  return (
    <div className="w-full">
      {/* Header */}
      <section
        aria-labelledby="orders-heading"
        className="border-b border-sage/30 bg-gradient-to-b from-soft-white via-cream to-cream"
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-10 sm:flex-row sm:items-end sm:justify-between sm:px-6 sm:py-12 lg:px-8">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.24em] text-gold">
              Your Tea Pantry Archive
            </p>
            <h1
              id="orders-heading"
              className="font-heading text-4xl font-semibold tracking-tight text-forest sm:text-5xl"
            >
              My Orders
            </h1>
            <p className="mt-2 text-sm text-charcoal/75">
              {orders.length} {orders.length === 1 ? 'order' : 'orders'} saved
              on this device, sorted newest first.
            </p>
          </div>

          <Link
            to="/shop"
            className="inline-flex w-fit items-center gap-2 rounded-full bg-forest px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-soft-white transition-colors duration-200 hover:bg-gold hover:text-forest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            <span>Continue Shopping</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Order Cards */}
      <section
        aria-label="Placed orders"
        className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8"
      >
        <div className="space-y-5">
          {orders.map((order) => {
            const previewItems = order.items.slice(0, 4)
            const remainingCount = Math.max(
              0,
              order.items.length - previewItems.length
            )

            return (
              <article
                key={order.id}
                className="flex flex-col gap-5 rounded-2xl border border-sage/35 bg-soft-white p-5 shadow-xs transition-colors duration-200 hover:border-gold/65 sm:p-6"
              >
                <div className="flex flex-col justify-between gap-4 border-b border-sage/25 pb-4 sm:flex-row sm:items-center">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="inline-flex items-center gap-1.5 font-heading text-xl font-semibold text-forest sm:text-2xl">
                        <Receipt
                          className="h-4 w-4 text-gold"
                          aria-hidden="true"
                        />
                        <span>{order.orderReference}</span>
                      </span>

                      <OrderStatusBadge status={order.status} />
                    </div>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-charcoal/70">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar
                          className="h-3.5 w-3.5 text-gold"
                          aria-hidden="true"
                        />
                        <span>{formatOrderDate(order.createdAt)}</span>
                      </span>
                      <span>
                        {order.totalItemCount}{' '}
                        {order.totalItemCount === 1 ? 'item' : 'items'}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-4 sm:justify-end">
                    <div className="sm:text-right">
                      <p className="text-[11px] uppercase tracking-[0.14em] text-charcoal/55">
                        Order Total
                      </p>
                      <p className="font-heading text-2xl font-semibold text-forest">
                        {formatINR(order.finalTotal)}
                      </p>
                    </div>

                    <Link
                      to={`/orders/${order.id}`}
                      className="inline-flex items-center gap-2 rounded-full border border-forest/35 bg-cream px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-forest transition-colors duration-200 hover:border-gold hover:bg-forest hover:text-soft-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                    >
                      <span>View Details</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>

                {/* Small Product Previews */}
                <div className="flex flex-wrap items-center gap-3">
                  {previewItems.map((item) => {
                    const key = getCartItemKey(
                      item.productId,
                      item.selectedWeight
                    )
                    return (
                      <div
                        key={key}
                        className="flex items-center gap-2.5 rounded-xl border border-sage/30 bg-cream/60 pr-3"
                      >
                        <div className="w-14 shrink-0 overflow-hidden rounded-l-xl">
                          <TeaImage
                            src={item.image}
                            alt={item.name}
                            fallbackTitle={item.name}
                            aspectClass="aspect-[4/3]"
                            tone="cream"
                          />
                        </div>
                        <div className="min-w-0 py-1.5">
                          <p className="max-w-44 truncate text-xs font-medium text-forest">
                            {item.name}
                          </p>
                          <p className="text-[11px] text-charcoal/65">
                            {item.selectedWeight} &times; {item.quantity}
                          </p>
                        </div>
                      </div>
                    )
                  })}

                  {remainingCount > 0 && (
                    <span className="rounded-full border border-sage/40 bg-cream px-3 py-1 text-xs font-medium text-forest">
                      +{remainingCount} more
                    </span>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      </section>
    </div>
  )
}

export default Orders
