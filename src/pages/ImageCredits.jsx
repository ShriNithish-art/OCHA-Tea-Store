import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Globe,
  Image as ImageIcon,
  Info,
  Scale,
  ShieldCheck,
} from 'lucide-react'
import attributions from '../data/image-attributions.json'
import products from '../data/products.json'
import worldMapData from '../data/worldMapPaths.json'
import TeaImage from '../components/TeaImage'

const PRODUCT_SLUG_BY_ID = products.reduce((acc, product) => {
  acc[product.id] = product.slug
  return acc
}, {})

const TYPE_FILTERS = [
  { id: 'all', label: 'All Images' },
  { id: 'product', label: 'Tea Products' },
  { id: 'origin', label: 'Tea Origins' },
  { id: 'category', label: 'Categories' },
]

function isShareAlikeLicense(licenseName = '') {
  return /by-sa/i.test(licenseName)
}

function getLicenseTier(licenseName = '') {
  if (isShareAlikeLicense(licenseName)) return 'sharealike'
  if (/cc0|public domain/i.test(licenseName)) return 'public-domain'
  return 'attribution'
}

function getItemDestination(entry) {
  if (entry.type === 'product') {
    const slug = PRODUCT_SLUG_BY_ID[entry.associatedId]
    return slug ? `/product/${slug}` : '/shop'
  }
  if (entry.type === 'origin') return `/origins/${entry.associatedId}`
  if (entry.type === 'category') return `/shop?category=${entry.associatedId}`
  return '/shop'
}

function ImageCredits() {
  const [activeType, setActiveType] = useState('all')
  const [onlyShareAlike, setOnlyShareAlike] = useState(false)

  const summary = useMemo(() => {
    let shareAlike = 0
    let attributionOnly = 0
    let publicDomain = 0
    const byType = { all: attributions.length, product: 0, origin: 0, category: 0 }

    for (const item of attributions) {
      if (byType[item.type] !== undefined) {
        byType[item.type] += 1
      }
      const tier = getLicenseTier(item.licenseName)
      if (tier === 'sharealike') shareAlike += 1
      else if (tier === 'public-domain') publicDomain += 1
      else attributionOnly += 1
    }

    return {
      total: attributions.length,
      shareAlike,
      attributionOnly,
      publicDomain,
      byType,
    }
  }, [])

  const filteredItems = useMemo(
    () =>
      attributions.filter((item) => {
        if (activeType !== 'all' && item.type !== activeType) return false
        if (onlyShareAlike && !isShareAlikeLicense(item.licenseName)) return false
        return true
      }),
    [activeType, onlyShareAlike]
  )

  return (
    <div className="w-full">
      {/* Editorial Hero */}
      <section
        aria-labelledby="credits-hero-heading"
        className="border-b border-sage/30 bg-gradient-to-b from-soft-white via-cream to-cream"
      >
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <Link
            to="/"
            className="mb-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-forest transition-colors hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>

          <div className="max-w-3xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-sage/50 bg-soft-white px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-forest">
              <Scale className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
              <span>Open Media Attribution</span>
            </div>

            <h1
              id="credits-hero-heading"
              className="font-heading text-4xl font-semibold tracking-tight text-forest sm:text-5xl"
            >
              Image Credits &amp; Licensing
            </h1>

            <p className="mt-4 text-base leading-relaxed text-charcoal/80 sm:text-lg">
              Full photographer, source, and Creative Commons license records for all{' '}
              {summary.total} locally hosted photographs across OCHA&rsquo;s tea
              categories, global origin profiles, and product catalogue.
            </p>
          </div>
        </div>
      </section>

      {/* Licensing Overview & ShareAlike Compliance Notice */}
      <section
        aria-labelledby="licensing-obligations-heading"
        className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8"
      >
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border border-sage/40 bg-soft-white p-6 shadow-xs lg:col-span-8 sm:p-7">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-sage/50 bg-cream text-forest">
                <Info className="h-4 w-4 text-gold" aria-hidden="true" />
              </span>
              <div>
                <h2
                  id="licensing-obligations-heading"
                  className="font-heading text-2xl font-semibold text-forest"
                >
                  Attribution &amp; Creative Commons ShareAlike Notice
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-charcoal/80">
                  Photographs in OCHA are sourced from Wikimedia Commons and
                  Openverse (Flickr) under documented open licenses.{' '}
                  <strong className="font-semibold text-forest">
                    These images are not blanket public domain:
                  </strong>{' '}
                  {summary.attributionOnly + summary.shareAlike} of{' '}
                  {summary.total} photographs carry Creative Commons Attribution
                  requirements requiring credit to the original creator, a link
                  to the source and license, and disclosure of any changes made.
                </p>
                <p className="mt-3 rounded-xl border border-gold/35 bg-cream/80 p-3.5 text-xs leading-relaxed text-charcoal/85">
                  <strong className="font-semibold uppercase tracking-[0.12em] text-forest">
                    ShareAlike (CC BY-SA) Obligation:{' '}
                  </strong>
                  {summary.shareAlike} photographs carry a{' '}
                  <code className="font-medium text-forest">CC BY-SA</code>{' '}
                  license (versions 2.0, 2.5, 3.0, and 4.0). If any ShareAlike
                  image is remixed, transformed, or built upon and distributed, the
                  resulting derivative work must be distributed under the same or
                  a compatible ShareAlike license with full attribution preserved.
                </p>
              </div>
            </div>
          </div>

          <aside
            aria-label="License distribution and map data credit"
            className="flex flex-col justify-between gap-4 rounded-2xl border border-sage/40 bg-forest p-6 text-cream shadow-xs lg:col-span-4"
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                Collection Breakdown
              </p>
              <dl className="mt-4 space-y-2.5 text-sm">
                <div className="flex items-center justify-between border-b border-sage/20 pb-2">
                  <dt className="text-cream/80">Total Catalogued Photos</dt>
                  <dd className="font-heading text-xl font-semibold text-soft-white">
                    {summary.total}
                  </dd>
                </div>
                <div className="flex items-center justify-between border-b border-sage/20 pb-2">
                  <dt className="text-cream/80">CC BY-SA (ShareAlike)</dt>
                  <dd className="font-heading text-xl font-semibold text-gold">
                    {summary.shareAlike}
                  </dd>
                </div>
                <div className="flex items-center justify-between border-b border-sage/20 pb-2">
                  <dt className="text-cream/80">CC BY (Attribution Only)</dt>
                  <dd className="font-heading text-xl font-semibold text-soft-white">
                    {summary.attributionOnly}
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-cream/80">CC0 / Public Domain</dt>
                  <dd className="font-heading text-xl font-semibold text-soft-white">
                    {summary.publicDomain}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="rounded-xl border border-gold/30 bg-soft-white/10 p-3.5 text-xs leading-relaxed text-cream/85">
              <p className="inline-flex items-center gap-1.5 font-semibold text-gold">
                <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                <span>World Map Cartography</span>
              </p>
              <p className="mt-1">
                {worldMapData.source} &mdash;{' '}
                <a
                  href={worldMapData.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-gold/60 underline-offset-2 hover:text-gold"
                >
                  {worldMapData.license}
                </a>
                .
              </p>
            </div>
          </aside>
        </div>
      </section>

      {/* Filter Controls */}
      <section
        aria-label="Filter image attributions"
        className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8"
      >
        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-sage/35 bg-soft-white p-4 sm:flex-row sm:items-center sm:px-6">
          <div
            role="group"
            aria-label="Filter by asset category"
            className="flex flex-wrap gap-2"
          >
            {TYPE_FILTERS.map((filter) => {
              const isSelected = activeType === filter.id
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setActiveType(filter.id)}
                  aria-pressed={isSelected}
                  className={`rounded-full border px-4 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
                    isSelected
                      ? 'border-forest bg-forest text-soft-white'
                      : 'border-sage/45 bg-cream text-forest hover:border-gold hover:text-gold'
                  }`}
                >
                  {filter.label} ({summary.byType[filter.id]})
                </button>
              )
            })}
          </div>

          <label className="inline-flex cursor-pointer items-center gap-2.5 text-xs font-medium text-forest">
            <input
              type="checkbox"
              checked={onlyShareAlike}
              onChange={(event) => setOnlyShareAlike(event.target.checked)}
              className="h-4 w-4 rounded border-sage text-forest accent-forest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            />
            <span>Show CC BY-SA ShareAlike only ({summary.shareAlike})</span>
          </label>
        </div>

        <p className="mt-4 text-xs font-medium uppercase tracking-[0.14em] text-charcoal/70">
          Showing {filteredItems.length} of {summary.total} attributed images
        </p>
      </section>

      {/* Complete 46-Image Attribution Directory */}
      <section
        aria-label="Attributed image directory"
        className="mx-auto max-w-7xl px-4 pt-4 pb-16 sm:px-6 lg:px-8"
      >
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((entry) => {
            const shareAlike = isShareAlikeLicense(entry.licenseName)
            const destination = getItemDestination(entry)

            return (
              <article
                key={entry.localPath}
                className="flex flex-col overflow-hidden rounded-2xl border border-sage/35 bg-soft-white shadow-xs transition-shadow hover:shadow-md"
              >
                <TeaImage
                  src={entry.localPath}
                  alt={entry.associatedName}
                  fallbackTitle={entry.associatedName}
                  fallbackSubtitle={entry.type}
                  badgeText={entry.type}
                  aspectClass="aspect-[16/10]"
                  tone="cream"
                />

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-start justify-between gap-2">
                    <h2 className="font-heading text-xl font-semibold text-forest">
                      <Link
                        to={destination}
                        className="transition-colors hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                      >
                        {entry.associatedName}
                      </Link>
                    </h2>

                    {shareAlike && (
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-gold/45 bg-cream px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-forest">
                        <ShieldCheck
                          className="h-3 w-3 text-gold"
                          aria-hidden="true"
                        />
                        <span>ShareAlike</span>
                      </span>
                    )}
                  </div>

                  <p className="mt-1 inline-flex items-center gap-1.5 truncate text-[11px] text-charcoal/65">
                    <ImageIcon className="h-3 w-3 shrink-0 text-gold" aria-hidden="true" />
                    <span className="truncate">{entry.filename}</span>
                  </p>

                  <dl className="mt-4 space-y-2 border-t border-sage/25 pt-3 text-xs">
                    <div className="flex justify-between gap-3">
                      <dt className="shrink-0 font-semibold text-charcoal/70">
                        Creator
                      </dt>
                      <dd className="text-right font-medium text-forest">
                        {entry.creator}
                      </dd>
                    </div>

                    <div className="flex justify-between gap-3">
                      <dt className="shrink-0 font-semibold text-charcoal/70">
                        Source
                      </dt>
                      <dd className="text-right">
                        <a
                          href={entry.sourcePageUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-medium text-forest underline decoration-sage underline-offset-2 transition-colors hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                        >
                          <span>{entry.sourceProvider}</span>
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </a>
                      </dd>
                    </div>

                    <div className="flex justify-between gap-3">
                      <dt className="shrink-0 font-semibold text-charcoal/70">
                        License
                      </dt>
                      <dd className="text-right">
                        <a
                          href={entry.licenseUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-medium text-forest underline decoration-gold/70 underline-offset-2 transition-colors hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                        >
                          <span>{entry.licenseName}</span>
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </a>
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-4 border-t border-sage/20 pt-3">
                    <Link
                      to={destination}
                      className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-forest transition-colors hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                    >
                      <span>View in Storefront</span>
                      <ArrowRight className="h-3 w-3 text-gold" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </section>
    </div>
  )
}

export default ImageCredits
