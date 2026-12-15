import { useRef, useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Leaf,
  Lock,
  Truck,
} from 'lucide-react'
import products from '../data/products.json'
import { useCart } from '../hooks/useCart'
import TeaImage from '../components/TeaImage'
import { formatINR } from '../utils/formatters'
import { getCartItemKey } from '../utils/cartHelpers'
import {
  INITIAL_CHECKOUT_FORM,
  createOrderSnapshot,
  getAllOrders,
  saveOrder,
  validateCheckoutForm,
  verifyCartForOrder,
} from '../utils/orderHelpers'

function FormField({
  id,
  name,
  label,
  type = 'text',
  value,
  onChange,
  error,
  placeholder,
  autoComplete,
  required = true,
  inputMode,
  maxLength,
}) {
  const errorId = `${id}-error`

  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-forest"
      >
        {label}
        {required ? (
          <span className="ml-1 text-gold" aria-hidden="true">
            *
          </span>
        ) : (
          <span className="ml-1.5 font-normal normal-case tracking-normal text-charcoal/55">
            (Optional)
          </span>
        )}
      </label>

      <input
        id={id}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        autoComplete={autoComplete}
        inputMode={inputMode}
        maxLength={maxLength}
        aria-required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={`w-full rounded-xl border bg-cream/55 px-4 py-2.5 text-sm text-charcoal placeholder:text-charcoal/45 transition-colors focus:bg-soft-white focus:outline-none ${
          error
            ? 'border-red-700/70 focus:border-red-700'
            : 'border-sage/50 focus:border-gold'
        }`}
      />

      {error && (
        <p id={errorId} role="alert" className="mt-1.5 text-xs text-red-800">
          {error}
        </p>
      )}
    </div>
  )
}

function Checkout() {
  const { items, totalQuantity, subtotal, grandTotal, clearCart } = useCart()
  const [formData, setFormData] = useState(INITIAL_CHECKOUT_FORM)
  const [fieldErrors, setFieldErrors] = useState({})
  const [submitError, setSubmitError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [placedOrderId, setPlacedOrderId] = useState(null)
  const submitLockRef = useRef(false)

  if (placedOrderId) {
    return <Navigate to={`/order-success/${placedOrderId}`} replace />
  }

  if (items.length === 0) {
    return <Navigate to="/cart" replace />
  }

  const handleFieldChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))

    if (fieldErrors[name]) {
      setFieldErrors((prev) => {
        const next = { ...prev }
        delete next[name]
        return next
      })
    }
    if (submitError) {
      setSubmitError('')
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (submitLockRef.current || isSubmitting) return

    const { isValid, errors, sanitized } = validateCheckoutForm(formData)
    if (!isValid) {
      setFieldErrors(errors)
      setSubmitError('Please review and correct the highlighted fields.')
      return
    }

    submitLockRef.current = true
    setIsSubmitting(true)
    setSubmitError('')

    const verifiedCart = verifyCartForOrder(items, products)
    if (!verifiedCart.ok) {
      setSubmitError(verifiedCart.error)
      setIsSubmitting(false)
      submitLockRef.current = false
      return
    }

    const existingOrders = getAllOrders()
    const order = createOrderSnapshot({
      sanitizedCustomer: sanitized,
      verifiedCart,
      existingOrders,
    })

    const saved = saveOrder(order)
    if (!saved) {
      setSubmitError(
        'Unable to save your order to local browser storage. Please check browser storage permissions and try again.'
      )
      setIsSubmitting(false)
      submitLockRef.current = false
      return
    }

    setPlacedOrderId(order.id)
    clearCart()
  }

  return (
    <div className="w-full">
      {/* Header */}
      <section
        aria-labelledby="checkout-heading"
        className="border-b border-sage/30 bg-gradient-to-b from-soft-white via-cream to-cream"
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-10 sm:flex-row sm:items-end sm:justify-between sm:px-6 sm:py-12 lg:px-8">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.24em] text-gold">
              OCHA &mdash; Order Placement
            </p>
            <h1
              id="checkout-heading"
              className="font-heading text-4xl font-semibold tracking-tight text-forest sm:text-5xl"
            >
              Checkout
            </h1>
            <p className="mt-2 text-sm text-charcoal/75">
              Complete your delivery details to confirm your tea order.
            </p>
          </div>

          <Link
            to="/cart"
            className="inline-flex w-fit items-center gap-2 rounded-full border border-sage/50 bg-soft-white px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-forest transition-colors hover:border-gold hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Cart</span>
          </Link>
        </div>
      </section>

      {/* Two-Column Checkout Form & Order Summary */}
      <section
        aria-label="Checkout details and order summary"
        className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8"
      >
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Customer Form */}
          <form
            noValidate
            onSubmit={handleSubmit}
            className="space-y-8 rounded-2xl border border-sage/35 bg-soft-white p-5 shadow-xs sm:p-8 lg:col-span-7"
          >
            {submitError && (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-xl border border-red-700/35 bg-red-50 px-4 py-3 text-sm text-red-900"
              >
                <AlertCircle
                  className="mt-0.5 h-4 w-4 shrink-0 text-red-800"
                  aria-hidden="true"
                />
                <span>{submitError}</span>
              </div>
            )}

            {/* Contact Details */}
            <div>
              <h2 className="border-b border-sage/25 pb-3 font-heading text-2xl font-semibold text-forest">
                Customer Information
              </h2>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <FormField
                    id="checkout-fullName"
                    name="fullName"
                    label="Full Name"
                    value={formData.fullName}
                    onChange={handleFieldChange}
                    error={fieldErrors.fullName}
                    placeholder="e.g. Ananya Menon"
                    autoComplete="name"
                  />
                </div>

                <FormField
                  id="checkout-phone"
                  name="phone"
                  label="Phone Number"
                  type="tel"
                  inputMode="tel"
                  value={formData.phone}
                  onChange={handleFieldChange}
                  error={fieldErrors.phone}
                  placeholder="10-digit Indian mobile"
                  autoComplete="tel"
                />

                <FormField
                  id="checkout-email"
                  name="email"
                  label="Email Address"
                  type="email"
                  value={formData.email}
                  onChange={handleFieldChange}
                  error={fieldErrors.email}
                  placeholder="you@example.com"
                  autoComplete="email"
                />
              </div>
            </div>

            {/* Delivery Address */}
            <div>
              <h2 className="border-b border-sage/25 pb-3 font-heading text-2xl font-semibold text-forest">
                Delivery Address
              </h2>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <FormField
                    id="checkout-houseNumber"
                    name="houseNumber"
                    label="House Number / Building Name"
                    value={formData.houseNumber}
                    onChange={handleFieldChange}
                    error={fieldErrors.houseNumber}
                    placeholder="Flat, House no., Building, Apartment"
                    autoComplete="address-line1"
                  />
                </div>

                <div className="sm:col-span-2">
                  <FormField
                    id="checkout-streetAddress"
                    name="streetAddress"
                    label="Street Address"
                    value={formData.streetAddress}
                    onChange={handleFieldChange}
                    error={fieldErrors.streetAddress}
                    placeholder="Street, Area, Locality"
                    autoComplete="address-line2"
                  />
                </div>

                <FormField
                  id="checkout-city"
                  name="city"
                  label="City"
                  value={formData.city}
                  onChange={handleFieldChange}
                  error={fieldErrors.city}
                  placeholder="City"
                  autoComplete="address-level2"
                />

                <FormField
                  id="checkout-state"
                  name="state"
                  label="State"
                  value={formData.state}
                  onChange={handleFieldChange}
                  error={fieldErrors.state}
                  placeholder="State"
                  autoComplete="address-level1"
                />

                <FormField
                  id="checkout-pinCode"
                  name="pinCode"
                  label="PIN Code"
                  inputMode="numeric"
                  maxLength={6}
                  value={formData.pinCode}
                  onChange={handleFieldChange}
                  error={fieldErrors.pinCode}
                  placeholder="6-digit PIN code"
                  autoComplete="postal-code"
                />

                <div className="sm:col-span-2">
                  <label
                    htmlFor="checkout-deliveryInstructions"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-forest"
                  >
                    Delivery Instructions
                    <span className="ml-1.5 font-normal normal-case tracking-normal text-charcoal/55">
                      (Optional)
                    </span>
                  </label>
                  <textarea
                    id="checkout-deliveryInstructions"
                    name="deliveryInstructions"
                    rows={3}
                    value={formData.deliveryInstructions}
                    onChange={handleFieldChange}
                    placeholder="Landmark, preferred delivery window, or gate instructions..."
                    className="w-full rounded-xl border border-sage/50 bg-cream/55 px-4 py-2.5 text-sm text-charcoal placeholder:text-charcoal/45 transition-colors focus:border-gold focus:bg-soft-white focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Payment Method (Demo Cash on Delivery) */}
            <div>
              <h2 className="border-b border-sage/25 pb-3 font-heading text-2xl font-semibold text-forest">
                Payment Method
              </h2>

              <div className="mt-4 rounded-xl border border-forest/35 bg-cream/70 p-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-forest"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-semibold text-forest">
                      Cash on Delivery (Demo Order Placement)
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-charcoal/75">
                      No online payment is processed in this demo storefront. No
                      card or banking information is requested.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-forest px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.14em] text-soft-white transition-colors duration-200 hover:bg-gold hover:text-forest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Lock className="h-4 w-4" aria-hidden="true" />
                <span>
                  {isSubmitting
                    ? 'Placing Order...'
                    : `Place Order · ${formatINR(grandTotal)}`}
                </span>
              </button>
            </div>
          </form>

          {/* Right Column: Order Summary */}
          <aside
            aria-label="Order summary"
            className="rounded-2xl border border-sage/35 bg-soft-white p-6 shadow-xs lg:sticky lg:top-24 lg:col-span-5"
          >
            <div className="flex items-center justify-between border-b border-sage/25 pb-4">
              <div className="flex items-center gap-2">
                <Leaf className="h-4 w-4 text-gold" aria-hidden="true" />
                <h2 className="font-heading text-2xl font-semibold text-forest">
                  Order Summary
                </h2>
              </div>
              <span className="text-xs font-medium text-charcoal/65">
                {totalQuantity} {totalQuantity === 1 ? 'item' : 'items'}
              </span>
            </div>

            <ul className="divide-y divide-sage/25">
              {items.map((item) => {
                const key = getCartItemKey(item.productId, item.selectedWeight)
                return (
                  <li key={key} className="flex items-center gap-3.5 py-4">
                    <div className="w-18 shrink-0 overflow-hidden rounded-lg border border-sage/25">
                      <TeaImage
                        src={item.image}
                        alt={item.name}
                        fallbackTitle={item.name}
                        aspectClass="aspect-[4/3]"
                        tone="cream"
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="truncate font-heading text-lg font-semibold text-forest">
                        {item.name}
                      </p>
                      <p className="mt-0.5 text-xs text-charcoal/70">
                        {item.selectedWeight} &times; {item.quantity} &middot;{' '}
                        {formatINR(item.unitPrice)} each
                      </p>
                    </div>

                    <p className="shrink-0 font-heading text-lg font-semibold text-forest">
                      {formatINR(item.unitPrice * item.quantity)}
                    </p>
                  </li>
                )
              })}
            </ul>

            <dl className="mt-2 space-y-3 border-t border-sage/30 pt-4 text-sm">
              <div className="flex items-center justify-between gap-3">
                <dt className="text-charcoal/75">
                  Order Subtotal ({totalQuantity}{' '}
                  {totalQuantity === 1 ? 'item' : 'items'})
                </dt>
                <dd className="font-semibold text-forest">
                  {formatINR(subtotal)}
                </dd>
              </div>

              <div className="flex items-start justify-between gap-3">
                <dt className="inline-flex items-center gap-1.5 text-charcoal/75">
                  <Truck className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                  <span>Shipping</span>
                </dt>
                <dd className="text-right text-xs font-medium text-charcoal/65">
                  Not charged in demo (Calculated at checkout)
                </dd>
              </div>

              <div className="flex items-baseline justify-between gap-3 border-t border-sage/30 pt-4">
                <dt className="font-heading text-xl font-semibold text-forest">
                  Final Order Total
                </dt>
                <dd className="font-heading text-2xl font-semibold text-forest">
                  {formatINR(grandTotal)}
                </dd>
              </div>
            </dl>
          </aside>
        </div>
      </section>
    </div>
  )
}

export default Checkout
