import { useEffect, useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ChevronRight,
  Coffee,
  Globe,
  Leaf,
  MapPin,
} from 'lucide-react'
import origins from '../data/origins.json'
import products from '../data/products.json'
import categories from '../data/categories.json'
import TeaImage from '../components/TeaImage'
import ProductCard from '../components/ProductCard'
import SectionHeader from '../components/SectionHeader'
import {
  getCategoriesForOrigin,
  getOriginBySlug,
  getProductsByOriginCountry,
} from '../utils/originHelpers'

function OriginNotFound({ slug }) {
  return (
    <div className="flex flex-1 items-center justify-center px-4 py-16 sm:px-6 lg:px-8">
      <section
        aria-labelledby="origin-not-found-heading"
        className="w-full max-w-xl rounded-2xl border border-sage/40 bg-soft-white px-6 py-14 text-center shadow-xs sm:px-12"
      >
        <div className="mx-auto mb-6 flex h-12 w-12 items-center justify-center rounded-full border border-sage/50 bg-cream text-forest">
          <Globe className="h-5 w-5 text-gold" aria-hidden="true" />
        </div>

        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.22em] text-gold">
          Origin Not Found
        </p>

        <h1
          id="origin-not-found-heading"
          className="font-heading text-3xl font-semibold text-forest sm:text-4xl"
        >
          We could not find this tea origin
        </h1>

        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-charcoal/75 sm:text-base">
          {slug
            ? `No tea origin profile matching "${slug}" exists in our atlas.`
            : 'No origin identifier was provided.'}{' '}
          Explore our eight global tea nations or browse the full shop.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            to="/origins"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-forest px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-soft-white transition-colors duration-200 hover:bg-gold hover:text-forest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:w-auto"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Explore Tea Origins</span>
          </Link>

          <Link
            to="/shop"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-forest/30 bg-soft-white px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-forest transition-colors duration-200 hover:border-gold hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:w-auto"
          >
            <span>Browse Shop</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  )
}

function OriginDetails() {
  const { slug } = useParams()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [slug])

  const origin = useMemo(() => getOriginBySlug(origins, slug), [slug])

  const categoryNameById = useMemo(
    () =>
      categories.reduce((acc, category) => {
        acc[category.id] = category.name
        return acc
      }, {}),
    []
  )

  const originProducts = useMemo(
    () =>
      origin ? getProductsByOriginCountry(products, origin.country) : [],
    [origin]
  )

  const relevantCategories = useMemo(
    () => getCategoriesForOrigin(origin, categories),
    [origin]
  )

  const otherOrigins = useMemo(
    () => origins.filter((item) => item.id !== origin?.id),
    [origin]
  )

  if (!origin) {
    return <OriginNotFound slug={slug} />
  }

  return (
    <div className="w-full">
      {/* Breadcrumb */}
      <div className="border-b border-sage/30 bg-soft-white/75">
        <nav
          aria-label="Breadcrumb"
          className="mx-auto flex max-w-7xl flex-wrap items-center gap-1.5 px-4 py-3.5 text-xs text-charcoal/70 sm:px-6 lg:px-8"
        >
          <Link
            to="/"
            className="transition-colors hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-sage" aria-hidden="true" />
          <Link
            to="/origins"
            className="transition-colors hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            Tea Origins
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-sage" aria-hidden="true" />
          <span aria-current="page" className="font-medium text-forest">
            {origin.country}
          </span>
        </nav>
      </div>

      {/* Origin Hero Overview */}
      <section
        aria-labelledby="origin-country-heading"
        className="border-b border-sage/30 bg-gradient-to-b from-soft-white via-cream to-cream"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-16">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-sage/35 bg-soft-white shadow-sm">
              <TeaImage
                src={origin.image}
                alt={`Tea landscapes and gardens of ${origin.country}`}
                fallbackTitle={origin.country}
                fallbackSubtitle="Origin Terroir"
                aspectClass="aspect-[4/3]"
                tone="gold"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-sage/50 bg-soft-white px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-forest">
              <Globe className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
              <span>Origin Profile</span>
            </div>

            <h1
              id="origin-country-heading"
              className="font-heading text-4xl font-semibold tracking-tight text-forest sm:text-5xl lg:text-[3.5rem]"
            >
              {origin.country}
            </h1>

            <p className="mt-4 text-base leading-relaxed text-charcoal/85 sm:text-lg">
              {origin.introduction}
            </p>

            <div className="mt-7 grid grid-cols-2 gap-4 border-y border-sage/30 py-4 sm:max-w-md">
              <div>
                <p className="text-[11px] uppercase tracking-[0.14em] text-charcoal/60">
                  Celebrated Regions
                </p>
                <p className="mt-0.5 font-heading text-2xl font-semibold text-forest">
                  {origin.famousRegions.length}
                </p>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.14em] text-charcoal/60">
                  OCHA Harvests
                </p>
                <p className="mt-0.5 font-heading text-2xl font-semibold text-forest">
                  {originProducts.length}{' '}
                  {originProducts.length === 1 ? 'Tea' : 'Teas'}
                </p>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/origins"
                className="inline-flex items-center gap-2 rounded-full border border-forest/30 bg-soft-white px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-forest transition-colors hover:border-gold hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>All Tea Origins</span>
              </Link>

              <Link
                to="/shop"
                className="inline-flex items-center gap-2 rounded-full bg-forest px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-soft-white transition-colors hover:bg-gold hover:text-forest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                <span>Visit Full Shop</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Tea Culture & Historical Background */}
      <section
        aria-label={`Tea culture and history of ${origin.country}`}
        className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
      >
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <article className="rounded-2xl border border-sage/35 bg-soft-white p-6 shadow-xs sm:p-8">
            <div className="mb-4 flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-sage/50 bg-cream text-forest">
                <Coffee className="h-4 w-4 text-gold" aria-hidden="true" />
              </span>
              <h2 className="font-heading text-2xl font-semibold text-forest sm:text-3xl">
                Tea Culture
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-charcoal/85 sm:text-base">
              {origin.teaCulture}
            </p>
          </article>

          <article className="rounded-2xl border border-sage/35 bg-soft-white p-6 shadow-xs sm:p-8">
            <div className="mb-4 flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-sage/50 bg-cream text-forest">
                <BookOpen className="h-4 w-4 text-gold" aria-hidden="true" />
              </span>
              <h2 className="font-heading text-2xl font-semibold text-forest sm:text-3xl">
                Historical Background
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-charcoal/85 sm:text-base">
              {origin.history}
            </p>
          </article>
        </div>

        {/* Regions, Popular Tea Types & Relevant Categories */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-sage/35 bg-soft-white p-6 shadow-xs">
            <div className="mb-3 flex items-center gap-2">
              <MapPin className="h-4 w-4 text-gold" aria-hidden="true" />
              <h3 className="font-heading text-xl font-semibold text-forest">
                Famous Tea Regions
              </h3>
            </div>
            <ul className="flex flex-wrap gap-2">
              {origin.famousRegions.map((region) => (
                <li
                  key={region}
                  className="rounded-full border border-sage/45 bg-cream px-3 py-1 text-xs font-medium text-forest"
                >
                  {region}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-sage/35 bg-soft-white p-6 shadow-xs">
            <div className="mb-3 flex items-center gap-2">
              <Leaf className="h-4 w-4 text-gold" aria-hidden="true" />
              <h3 className="font-heading text-xl font-semibold text-forest">
                Popular Tea Types
              </h3>
            </div>
            <ul className="flex flex-wrap gap-2">
              {origin.popularTeaTypes.map((teaType) => (
                <li
                  key={teaType}
                  className="rounded-full border border-sage/45 bg-cream px-3 py-1 text-xs font-medium text-forest"
                >
                  {teaType}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-sage/35 bg-soft-white p-6 shadow-xs">
            <div className="mb-3 flex items-center gap-2">
              <Globe className="h-4 w-4 text-gold" aria-hidden="true" />
              <h3 className="font-heading text-xl font-semibold text-forest">
                Relevant Categories
              </h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {relevantCategories.map((category) => (
                <Link
                  key={category.id}
                  to={`/shop?category=${encodeURIComponent(category.slug)}`}
                  className="inline-flex items-center gap-1 rounded-full border border-forest/30 bg-soft-white px-3 py-1 text-xs font-semibold text-forest transition-colors hover:border-gold hover:bg-forest hover:text-soft-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                >
                  <span>{category.name}</span>
                  <ArrowRight className="h-3 w-3" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Origin Product Collection */}
      <section
        aria-labelledby="origin-products-heading"
        className="border-y border-sage/30 bg-soft-white/70 py-14 sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            id="origin-products-heading"
            eyebrow={`${origin.country} Harvests`}
            title={`Discover Teas from ${origin.country}`}
            subtitle={`Single-origin teas and botanical infusions sourced from ${origin.country} in our current collection.`}
            align="left"
            action={
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-forest transition-colors hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
              >
                <span>Browse All Teas</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            }
          />

          {originProducts.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
              {originProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  categoryName={
                    categoryNameById[product.categoryId] ?? 'Specialty Tea'
                  }
                  showFeaturedBadge
                />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-sage/40 bg-soft-white px-6 py-12 text-center shadow-xs">
              <p className="font-heading text-2xl font-semibold text-forest">
                No seasonal releases currently listed from {origin.country}
              </p>
              <p className="mx-auto mt-2 max-w-md text-sm text-charcoal/75">
                Explore our full global tea pantry to discover other current
                harvests.
              </p>
              <Link
                to="/shop"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-forest px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-soft-white transition-colors hover:bg-gold hover:text-forest"
              >
                <span>Explore Full Collection</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Explore Other Origins */}
      <section
        aria-label="Other tea origins"
        className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"
      >
        <div className="flex flex-col gap-4 rounded-2xl border border-sage/35 bg-soft-white p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">
              Continue Exploring
            </p>
            <h2 className="mt-1 font-heading text-2xl font-semibold text-forest">
              Other Tea-Producing Nations
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {otherOrigins.map((item) => (
              <Link
                key={item.id}
                to={`/origins/${item.slug}`}
                className="rounded-full border border-sage/45 bg-cream px-3.5 py-1.5 text-xs font-medium text-forest transition-colors hover:border-gold hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                {item.country}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default OriginDetails
