import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Globe, Leaf, MapPin } from 'lucide-react'
import origins from '../data/origins.json'
import products from '../data/products.json'
import TeaOriginsMap from '../components/TeaOriginsMap'
import TeaImage from '../components/TeaImage'
import SectionHeader from '../components/SectionHeader'
import { getProductsByOriginCountry } from '../utils/originHelpers'

function Origins() {
  const [selectedSlug, setSelectedSlug] = useState(origins[0]?.slug ?? 'india')

  const selectedOrigin = useMemo(
    () =>
      origins.find((origin) => origin.slug === selectedSlug) ?? origins[0] ?? null,
    [selectedSlug]
  )

  const productCountByCountry = useMemo(
    () =>
      origins.reduce((acc, origin) => {
        acc[origin.country] = getProductsByOriginCountry(
          products,
          origin.country
        ).length
        return acc
      }, {}),
    []
  )

  return (
    <div className="w-full">
      {/* Editorial Hero */}
      <section
        aria-labelledby="origins-hero-heading"
        className="border-b border-sage/30 bg-gradient-to-b from-soft-white via-cream to-cream"
      >
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="max-w-3xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-sage/50 bg-soft-white px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-forest">
              <Globe className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
              <span>Eight Heritage Tea Nations</span>
            </div>

            <h1
              id="origins-hero-heading"
              className="font-heading text-4xl font-semibold tracking-tight text-forest sm:text-5xl lg:text-[3.5rem]"
            >
              A World Steeped in Tea
            </h1>

            <p className="mt-4 text-base leading-relaxed text-charcoal/80 sm:text-lg">
              Every country has a story. Every cup has a journey. Explore the
              traditions, landscapes and extraordinary teas that make each
              origin unique.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Map + Country Selection Spotlight */}
      <section
        aria-label="Interactive tea origins map and selected country overview"
        className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8"
      >
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left: Interactive SVG World Map */}
          <div className="lg:col-span-7 xl:col-span-8">
            <TeaOriginsMap
              origins={origins}
              selectedSlug={selectedSlug}
              onSelectOrigin={setSelectedSlug}
            />
          </div>

          {/* Right: Selected Country Spotlight Panel */}
          {selectedOrigin && (
            <aside
              aria-live="polite"
              aria-label={`Selected origin: ${selectedOrigin.country}`}
              className="overflow-hidden rounded-2xl border border-sage/40 bg-soft-white shadow-xs lg:sticky lg:top-24 lg:col-span-5 xl:col-span-4"
            >
              <TeaImage
                src={selectedOrigin.image}
                alt={`Tea landscapes of ${selectedOrigin.country}`}
                fallbackTitle={selectedOrigin.country}
                fallbackSubtitle="Tea Origin"
                badgeText={`${productCountByCountry[selectedOrigin.country] ?? 0} Teas`}
                aspectClass="aspect-[4/3]"
                tone="gold"
              />

              <div className="p-6">
                <div className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-gold">
                  <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{selectedOrigin.famousRegions.slice(0, 2).join(' · ')}</span>
                </div>

                <h2 className="font-heading text-3xl font-semibold text-forest">
                  {selectedOrigin.country}
                </h2>

                <p className="mt-3 text-sm leading-relaxed text-charcoal/85">
                  {selectedOrigin.introduction}
                </p>

                <div className="mt-4 rounded-xl border border-sage/35 bg-cream/70 p-4">
                  <p className="mb-1 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-forest">
                    <Leaf className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                    <span>Tea Culture</span>
                  </p>
                  <p className="text-xs leading-relaxed text-charcoal/80 sm:text-sm">
                    {selectedOrigin.teaCulture}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {selectedOrigin.popularTeaTypes.map((teaType) => (
                    <span
                      key={teaType}
                      className="rounded-full border border-sage/45 bg-soft-white px-3 py-1 text-[11px] font-medium text-forest"
                    >
                      {teaType}
                    </span>
                  ))}
                </div>

                <Link
                  to={`/origins/${selectedOrigin.slug}`}
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-forest px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-soft-white transition-colors duration-200 hover:bg-gold hover:text-forest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                >
                  <span>Explore This Origin</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </aside>
          )}
        </div>
      </section>

      {/* Accessible Country Cards Directory (great for mobile & direct browsing) */}
      <section
        aria-labelledby="all-origins-heading"
        className="border-t border-sage/30 bg-soft-white/70 py-14 sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            id="all-origins-heading"
            eyebrow="Origin Directory"
            title="All Eight Tea Origins"
            subtitle="Choose any origin to read its cultural history, celebrated growing regions, and curated OCHA harvests."
          />

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {origins.map((origin) => {
              const count = productCountByCountry[origin.country] ?? 0
              const isSelectedOnMap = origin.slug === selectedSlug

              return (
                <article
                  key={origin.id}
                  className={`group flex h-full flex-col overflow-hidden rounded-2xl border bg-soft-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-gold/75 hover:shadow-md ${
                    isSelectedOnMap ? 'border-gold' : 'border-sage/35'
                  }`}
                >
                  <Link
                    to={`/origins/${origin.slug}`}
                    className="block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                  >
                    <TeaImage
                      src={origin.image}
                      alt={`Tea landscapes of ${origin.country}`}
                      fallbackTitle={origin.country}
                      fallbackSubtitle="Tea Origin"
                      badgeText={`${count} ${count === 1 ? 'Tea' : 'Teas'}`}
                      aspectClass="aspect-[4/3]"
                      tone="gold"
                      imgClassName="group-hover:scale-105"
                    />
                  </Link>

                  <div className="flex flex-1 flex-col p-5">
                    <div className="mb-1.5 flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-gold">
                      <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span className="truncate">{origin.famousRegions[0]}</span>
                    </div>

                    <Link
                      to={`/origins/${origin.slug}`}
                      className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                    >
                      <h3 className="font-heading text-2xl font-semibold text-forest transition-colors duration-200 group-hover:text-gold">
                        {origin.country}
                      </h3>
                    </Link>

                    <p className="mt-2 line-clamp-3 flex-1 text-xs leading-relaxed text-charcoal/75 sm:text-sm">
                      {origin.introduction}
                    </p>

                    <div className="mt-5 flex items-center justify-between gap-2 border-t border-sage/25 pt-4">
                      <Link
                        to={`/origins/${origin.slug}`}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-forest transition-colors hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                      >
                        <span>Explore Origin</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>

                      <button
                        type="button"
                        onClick={() => {
                          setSelectedSlug(origin.slug)
                          window.scrollTo({ top: 0, behavior: 'smooth' })
                        }}
                        className="text-[11px] font-medium text-charcoal/65 transition-colors hover:text-forest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                      >
                        Highlight on map
                      </button>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Origins
