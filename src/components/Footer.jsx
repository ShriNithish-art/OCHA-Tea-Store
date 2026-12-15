import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import OchaLogo from './OchaLogo'

const QUICK_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Shop Teas', to: '/shop' },
  { label: 'Tea Origins', to: '/origins' },
  { label: 'About OCHA', to: '/about' },
]

const SUPPORT_LINKS = [
  { label: 'Brewing Guide', to: '/brewing-guide' },
  { label: 'Shipping & Delivery', to: '/shipping' },
  { label: 'Returns & Care', to: '/returns' },
  { label: 'Contact Us', to: '/contact' },
  { label: 'Image Credits', to: '/image-credits' },
]

function FooterLinkGroup({ title, links }) {
  return (
    <div>
      <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
        {title}
      </h2>
      <ul className="space-y-2.5">
        {links.map((item) => (
          <li key={item.to}>
            <Link
              to={item.to}
              className="inline-block text-sm text-cream/80 transition-colors duration-200 hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Footer({
  quickLinks = QUICK_LINKS,
  supportLinks = SUPPORT_LINKS,
}) {
  const [newsletterEmail, setNewsletterEmail] = useState('')
  const [newsletterNotice, setNewsletterNotice] = useState('')
  const currentYear = new Date().getFullYear()

  const handleNewsletterSubmit = (event) => {
    event.preventDefault()
    const trimmed = newsletterEmail.trim()
    if (!trimmed) {
      setNewsletterNotice('Please enter an email address first.')
      return
    }
    setNewsletterNotice(
      'Demo preview: newsletter signups are not connected to a backend service.'
    )
    setNewsletterEmail('')
  }

  return (
    <footer className="border-t border-gold/25 bg-forest text-cream">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="sm:col-span-2 lg:col-span-4">
            <Link
              to="/"
              className="group inline-flex items-center rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
              aria-label="OCHA"
            >
              <OchaLogo variant="inverse" size="lg" layout="horizontal" />
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-cream/75">
              Curating rare single-origin loose-leaf teas and botanical infusions
              from storied high-mountain gardens across the globe.
            </p>
          </div>

          <div className="lg:col-span-2">
            <FooterLinkGroup title="Explore" links={quickLinks} />
          </div>

          <div className="lg:col-span-2">
            <FooterLinkGroup title="Customer Care" links={supportLinks} />
          </div>

          <div className="sm:col-span-2 lg:col-span-4">
            <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              The Tea Journal
            </h2>
            <p className="mb-4 text-sm leading-relaxed text-cream/75">
              Receive seasonal harvest notes, private tastings, and brewing rituals.
            </p>

            <form
              onSubmit={handleNewsletterSubmit}
              className="flex flex-col gap-2.5 sm:flex-row"
              aria-label="Newsletter signup"
            >
              <label htmlFor="footer-newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="footer-newsletter-email"
                type="email"
                value={newsletterEmail}
                onChange={(event) => {
                  setNewsletterEmail(event.target.value)
                  if (newsletterNotice) setNewsletterNotice('')
                }}
                placeholder="Your email address"
                autoComplete="email"
                className="min-w-0 flex-1 rounded-full border border-sage/35 bg-soft-white/10 px-4 py-2.5 text-sm text-cream placeholder:text-cream/70 transition-colors focus:border-gold focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-gold px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-forest transition-colors duration-200 hover:bg-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                <span>Subscribe</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </form>
            {newsletterNotice && (
              <p
                role="status"
                aria-live="polite"
                className="mt-2.5 text-xs text-cream/85"
              >
                {newsletterNotice}
              </p>
            )}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-sage/25 pt-6 text-xs text-cream/65 sm:flex-row">
          <p>&copy; {currentYear} OCHA — A World of Tea. All rights reserved.</p>
          <p className="tracking-[0.12em] text-gold/90 uppercase">
            Small-Batch &middot; Single-Origin
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
