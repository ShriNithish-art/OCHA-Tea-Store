import { getOrderStatusMeta } from '../utils/orderHelpers'

function OrderStatusBadge({ status, className = '' }) {
  const meta = getOrderStatusMeta(status)

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] ${meta.badgeClass} ${className}`}
    >
      <span
        aria-hidden="true"
        className={`h-1.5 w-1.5 rounded-full ${meta.dotClass}`}
      />
      <span>{meta.label}</span>
    </span>
  )
}

export default OrderStatusBadge
