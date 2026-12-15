import { Check, Clock, Package, Sparkles, Truck, XCircle } from 'lucide-react'
import { formatOrderDate } from '../utils/formatters'
import {
  ORDER_PROGRESS_STAGES,
  getOrderStatusMeta,
} from '../utils/orderHelpers'

const STAGE_DETAILS = {
  Placed: {
    label: 'Placed',
    caption: 'Order snapshot saved locally',
    icon: Sparkles,
  },
  Processing: {
    label: 'Processing',
    caption: 'Tea weighing & packing',
    icon: Package,
  },
  Shipped: {
    label: 'Shipped',
    caption: 'Dispatched for transit',
    icon: Truck,
  },
  Delivered: {
    label: 'Delivered',
    caption: 'Arrived at destination',
    icon: Check,
  },
}

function OrderTimeline({ status = 'Placed', createdAt }) {
  const statusMeta = getOrderStatusMeta(status)
  const isCancelled = status === 'Cancelled'
  const currentStageIndex = ORDER_PROGRESS_STAGES.indexOf(status)
  const resolvedIndex = currentStageIndex === -1 ? 0 : currentStageIndex

  return (
    <section
      aria-labelledby="order-timeline-heading"
      className="rounded-2xl border border-sage/35 bg-soft-white p-5 shadow-xs sm:p-7"
    >
      <div className="flex flex-col gap-2 border-b border-sage/25 pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2
            id="order-timeline-heading"
            className="font-heading text-2xl font-semibold text-forest"
          >
            Order Progress Overview
          </h2>
          <p className="mt-0.5 text-xs text-charcoal/65">
            Reflects the current saved order status (live courier tracking is
            not active in this local storefront).
          </p>
        </div>

        <span className="text-xs font-medium text-charcoal/70">
          {statusMeta.description}
        </span>
      </div>

      {isCancelled ? (
        <div className="mt-5 flex flex-col gap-3 rounded-xl border border-red-700/25 bg-red-50/70 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <XCircle
              className="mt-0.5 h-5 w-5 shrink-0 text-red-800"
              aria-hidden="true"
            />
            <div>
              <p className="text-sm font-semibold text-red-900">
                Order Cancelled
              </p>
              <p className="mt-0.5 text-xs text-red-900/80">
                This order was cancelled and will not proceed through
                processing or delivery stages.
              </p>
            </div>
          </div>

          {createdAt && (
            <span className="shrink-0 text-xs text-red-900/75">
              Placed: {formatOrderDate(createdAt)}
            </span>
          )}
        </div>
      ) : (
        <ol className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-4 md:gap-0">
          {ORDER_PROGRESS_STAGES.map((stageName, index) => {
            const detail = STAGE_DETAILS[stageName]
            const IconComponent = detail.icon
            const isCompleted = index < resolvedIndex
            const isCurrent = index === resolvedIndex
            const isLast = index === ORDER_PROGRESS_STAGES.length - 1

            return (
              <li
                key={stageName}
                aria-current={isCurrent ? 'step' : undefined}
                className="relative flex items-start gap-3.5 md:flex-col md:items-center md:text-center"
              >
                {/* Connector line (desktop horizontal) */}
                {!isLast && (
                  <span
                    aria-hidden="true"
                    className={`hidden md:block md:absolute md:top-5 md:left-[calc(50%+1.5rem)] md:h-0.5 md:w-[calc(100%-3rem)] ${
                      index < resolvedIndex ? 'bg-gold' : 'bg-sage/35'
                    }`}
                  />
                )}

                {/* Connector line (mobile vertical) */}
                {!isLast && (
                  <span
                    aria-hidden="true"
                    className={`absolute top-10 left-5 h-[calc(100%-1.5rem)] w-0.5 md:hidden ${
                      index < resolvedIndex ? 'bg-gold' : 'bg-sage/35'
                    }`}
                  />
                )}

                <div
                  className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-colors ${
                    isCompleted
                      ? 'border-forest bg-forest text-soft-white'
                      : isCurrent
                        ? 'border-gold bg-forest text-gold ring-4 ring-gold/20'
                        : 'border-sage/50 bg-cream text-charcoal/45'
                  }`}
                >
                  {isCompleted ? (
                    <Check className="h-4 w-4" aria-hidden="true" />
                  ) : isCurrent ? (
                    <IconComponent className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Clock className="h-4 w-4" aria-hidden="true" />
                  )}
                </div>

                <div className="min-w-0 pb-2 md:mt-3 md:px-2 md:pb-0">
                  <div className="flex flex-wrap items-center gap-2 md:justify-center">
                    <span
                      className={`font-heading text-lg font-semibold ${
                        isCompleted || isCurrent
                          ? 'text-forest'
                          : 'text-charcoal/55'
                      }`}
                    >
                      {detail.label}
                    </span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] ${
                        isCompleted
                          ? 'bg-forest/10 text-forest'
                          : isCurrent
                            ? 'bg-gold/20 text-forest'
                            : 'bg-sage/20 text-charcoal/60'
                      }`}
                    >
                      {isCompleted
                        ? 'Completed'
                        : isCurrent
                          ? 'Current'
                          : 'Pending'}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-charcoal/65">
                    {detail.caption}
                  </p>
                </div>
              </li>
            )
          })}
        </ol>
      )}
    </section>
  )
}

export default OrderTimeline
