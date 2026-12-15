import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, ShoppingBag, X } from 'lucide-react'
import OchaLogo from './OchaLogo'
import { useCart } from '../hooks/useCart'

const DEFAULT_NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/shop' },
  { label: 'Tea Origins', to: '/origins' },
  { label: 'My Orders', to: '/orders' },
  { label: 'About', to: '/about' },
]

function isNavItemActive(pathname, targetPath) {
  if (targetPath === '/') {
    return pathname === '/'
  }
  return pathname === targetPath || pathname.startsWith(`${targetPath}/`)
}

function Navbar({ links = DEFAULT_NAV_LINKS, cartCount }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { pathname } = useLocation()
  const { totalQuantity } = useCart()
  const displayCount = typeof cartCount === 'number' ? cartCount : totalQuantity

  useEffect(() => {
    if (!isMenuOpen) return

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isMenuOpen])

  const closeMenu = () => setIsMenuOpen(false)

  return (
    <header className="sticky top-0 z-40 border-b border-sage/35 bg-cream/95 text-forest backdrop-blur-sm">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          onClick={closeMenu}
          className="group inline-flex items-center rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
          aria-label="OCHA, Home"
        >
          <OchaLogo variant="default" size="md" layout="horizontal" />
        </Link>

        <nav aria-label="Primary navigation" className="hidden md:block">
          <ul className="flex items-center gap-8 lg:gap-10">
            {links.map((item) => {
              const isActive = isNavItemActive(pathname, item.to)
              return (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    aria-current={isActive ? 'page' : undefined}
                    className="group relative py-1 text-sm font-medium tracking-[0.08em] text-forest transition-colors duration-300 hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={`absolute bottom-0 left-0 h-px bg-gold transition-all duration-300 ${
                        isActive ? 'w-full' : 'w-0 group-hover:w-full'
                      }`}
                    />
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to="/cart"
            onClick={closeMenu}
            aria-label={
              displayCount === 0
                ? 'Shopping bag, empty'
                : `Shopping bag, ${displayCount} ${displayCount === 1 ? 'item' : 'items'}`
            }
            className="group relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-sage/45 bg-soft-white text-forest transition-all duration-300 hover:border-gold hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            <ShoppingBag className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            <span
              aria-hidden="true"
              className={`absolute -top-1 -right-1 flex h-4.5 min-w-4.5 items-center justify-center rounded-full px-1 text-[10px] font-semibold leading-none transition-colors duration-300 ${
                displayCount > 0
                  ? 'bg-forest text-soft-white group-hover:bg-gold'
                  : 'bg-sage/60 text-forest group-hover:bg-gold group-hover:text-soft-white'
              }`}
            >
              {displayCount}
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-sage/45 bg-soft-white text-forest transition-colors duration-300 hover:border-gold hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold md:hidden"
          >
            {isMenuOpen ? (
              <X className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-sage/30 bg-cream px-4 py-5 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {links.map((item) => {
              const isActive = isNavItemActive(pathname, item.to)
              return (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    onClick={closeMenu}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium tracking-[0.06em] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
                      isActive
                        ? 'bg-forest/8 text-forest'
                        : 'text-forest/85 hover:bg-soft-white hover:text-gold'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-gold"
                      />
                    )}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>
      )}
    </header>
  )
}

export default Navbar
