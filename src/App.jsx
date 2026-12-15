import { Suspense, lazy, useEffect } from 'react'
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom'
import { ArrowLeft, Leaf } from 'lucide-react'
import { CartProvider } from './context/CartContext'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'

const Shop = lazy(() => import('./pages/Shop'))
const ProductDetails = lazy(() => import('./pages/ProductDetails'))
const Cart = lazy(() => import('./pages/Cart'))
const Checkout = lazy(() => import('./pages/Checkout'))
const OrderSuccess = lazy(() => import('./pages/OrderSuccess'))
const Orders = lazy(() => import('./pages/Orders'))
const OrderDetails = lazy(() => import('./pages/OrderDetails'))
const Origins = lazy(() => import('./pages/Origins'))
const OriginDetails = lazy(() => import('./pages/OriginDetails'))
const ImageCredits = lazy(() => import('./pages/ImageCredits'))

function PageLoadingFallback() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex flex-1 items-center justify-center px-4 py-20"
    >
      <div className="flex items-center gap-3 rounded-full border border-sage/40 bg-soft-white px-5 py-2.5 text-xs font-medium uppercase tracking-[0.18em] text-forest shadow-xs">
        <Leaf className="h-4 w-4 text-gold" aria-hidden="true" />
        <span>Steeping page&hellip;</span>
      </div>
    </div>
  )
}

function RouteComingSoon() {
  return (
    <div className="flex flex-1 items-center justify-center px-4 py-16 sm:px-6 lg:px-8">
      <section
        aria-labelledby="coming-soon-title"
        className="w-full max-w-xl rounded-2xl border border-sage/40 bg-soft-white px-6 py-12 text-center shadow-xs sm:px-12 sm:py-16"
      >
        <div className="mx-auto mb-6 flex h-12 w-12 items-center justify-center rounded-full border border-sage/50 bg-cream text-forest">
          <Leaf className="h-5 w-5 text-gold" aria-hidden="true" />
        </div>

        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.22em] text-gold">
          OCHA &mdash; A World of Tea
        </p>

        <h1
          id="coming-soon-title"
          className="font-heading text-3xl font-semibold text-forest sm:text-4xl"
        >
          Experience Coming Soon
        </h1>

        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-charcoal/75 sm:text-base">
          This section is scheduled for an upcoming release. Return to the
          homepage to explore our tea categories, featured harvests, and global
          origins.
        </p>

        <Link
          to="/"
          className="mt-7 inline-flex items-center gap-2 rounded-full bg-forest px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-soft-white transition-colors duration-200 hover:bg-gold hover:text-forest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Home</span>
        </Link>
      </section>
    </div>
  )
}

const ROUTE_TITLES = [
  { match: (path) => path === '/', title: 'OCHA — A World of Tea' },
  { match: (path) => path === '/shop', title: 'Shop Curated Teas | OCHA' },
  { match: (path) => path === '/origins', title: 'Global Tea Origins | OCHA' },
  {
    match: (path) => path === '/image-credits',
    title: 'Image Credits & Licensing | OCHA',
  },
  {
    match: (path) => path.startsWith('/origins/'),
    title: 'Tea Origin Story | OCHA',
  },
  {
    match: (path) => path.startsWith('/product/'),
    title: 'Tea Details | OCHA',
  },
  { match: (path) => path === '/cart', title: 'Shopping Cart | OCHA' },
  { match: (path) => path === '/checkout', title: 'Checkout | OCHA' },
  {
    match: (path) => path.startsWith('/order-success/'),
    title: 'Order Confirmation | OCHA',
  },
  { match: (path) => path === '/orders', title: 'My Orders | OCHA' },
  {
    match: (path) => path.startsWith('/orders/'),
    title: 'Order Details | OCHA',
  },
]

function RouteEffects() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })

    const entry = ROUTE_TITLES.find((item) => item.match(pathname))
    document.title = entry ? entry.title : 'OCHA — A World of Tea'
  }, [pathname])

  return null
}

function AppShell({ children }) {
  return (
    <div className="flex min-h-screen flex-col bg-cream font-body text-charcoal selection:bg-forest selection:text-soft-white">
      <Navbar />
      <main className="flex flex-1 flex-col overflow-x-clip">{children}</main>
      <Footer />
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <RouteEffects />
      <CartProvider>
        <AppShell>
          <Suspense fallback={<PageLoadingFallback />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/origins" element={<Origins />} />
              <Route path="/origins/:slug" element={<OriginDetails />} />
              <Route path="/product/:slug" element={<ProductDetails />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/order-success/:orderId" element={<OrderSuccess />} />
              <Route path="/orders" element={<Orders />} />
              <Route path="/orders/:orderId" element={<OrderDetails />} />
              <Route path="/image-credits" element={<ImageCredits />} />
              <Route path="*" element={<RouteComingSoon />} />
            </Routes>
          </Suspense>
        </AppShell>
      </CartProvider>
    </BrowserRouter>
  )
}

export default App
