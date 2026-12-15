import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Compass,
  Droplets,
  Globe,
  Leaf,
  MapPin,
  Quote,
  Sparkles,
} from 'lucide-react'
import categories from '../data/categories.json'
import products from '../data/products.json'
import origins from '../data/origins.json'
import { BRAND_VALUES, DEMO_TESTIMONIALS } from '../data/homeContent'
import TeaImage from '../components/TeaImage'
import SectionHeader from '../components/SectionHeader'
import ProductCard from '../components/ProductCard'

const VALUE_ICON_MAP = {
  leaf: Leaf,
  compass: Compass,
  droplets: Droplets,
  globe: Globe,
}

function HeroBotanicalComposition() {
  return (
    <div className="relative mx-auto w-full max-w-md lg:max-w-none">
      <div className="relative overflow-hidden rounded-[2rem] border border-gold/35 bg-forest p-6 text-cream shadow-xl sm:p-8 lg:p-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-gold/15 blur-2xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-sage/15 blur-2xl"
        />

        <div className="relative rounded-2xl border border-gold/25 bg-soft-white/5 p-6 backdrop-blur-xs sm:p-8">
          <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.22em] text-gold">
            <span>Spring &amp; Highland Harvest</span>
            <span>8 Origins</span>
          </div>

          <div className="my-8 flex flex-col items-center justify-center text-center sm:my-10">
            <div className="relative flex h-36 w-36 items-center justify-center rounded-full border border-gold/45 bg-cream/8 sm:h-44 sm:w-44">
              <div className="absolute inset-2 rounded-full border border-sage/30" />
              <svg
                viewBox="0 0 120 120"
                className="h-24 w-24 text-gold sm:h-28 sm:w-28"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M60 98C60 66 60 38 60 22"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <path
                  d="M60 72C42 70 30 56 32 38C48 40 58 52 60 72Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  fill="rgba(168, 183, 160, 0.18)"
                />
                <path
                  d="M60 56C78 54 90 40 88 22C72 24 62 36 60 56Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  fill="rgba(185, 148, 85, 0.2)"
                />
                <path
                  d="M60 84C74 82 84 72 83 59C70 61 62 70 60 84Z"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  fill="rgba(247, 243, 233, 0.1)"
                />
              </svg>
            </div>

            <p className="mt-6 font-heading text-2xl font-medium tracking-wide text-cream sm:text-3xl">
              Single-Origin Leaves &amp; Botanicals
            </p>
            <p className="mt-2 max-w-xs text-xs leading-relaxed text-cream/75 sm:text-sm">
              Hand-plucked green, black, white, oolong, and caffeine-free herbal
              infusions curated for quiet daily rituals.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 border-t border-gold/25 pt-5 text-center">
            <div>
              <p className="font-heading text-xl font-semibold text-gold sm:text-2xl">
                30
              </p>
              <p className="text-[11px] uppercase tracking-[0.14em] text-cream/70">
                Curated Teas
              </p>
            </div>
            <div className="border-x border-gold/20">
              <p className="font-heading text-xl font-semibold text-gold sm:text-2xl">
                8
              </p>
              <p className="text-[11px] uppercase tracking-[0.14em] text-cream/70">
                Tea Nations
              </p>
            </div>
            <div>
              <p className="font-heading text-xl font-semibold text-gold sm:text-2xl">
                8
              </p>
              <p className="text-[11px] uppercase tracking-[0.14em] text-cream/70">
                Collections
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function Home() {
  const categoryNameById = useMemo(
    () =>
      categories.reduce((acc, category) => {
        acc[category.id] = category.name
        return acc
      }, {}),
    []
  )

  const featuredProducts = useMemo(
    () => products.filter((product) => product.featured),
    []
  )

  return (
    <div className="w-full">
      {/* 1. HERO SECTION */}
      <section
        aria-labelledby="hero-heading"
        className="relative overflow-hidden border-b border-sage/30 bg-gradient-to-b from-soft-white via-cream to-cream"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-24">
          <div className="lg:col-span-6">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-sage/50 bg-soft-white px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-forest">
              <Sparkles className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
              <span>OCHA &mdash; A World of Tea</span>
            </div>

            <h1
              id="hero-heading"
              className="font-heading text-4xl font-semibold leading-[1.08] tracking-tight text-forest sm:text-5xl lg:text-6xl xl:text-[4.25rem]"
            >
              Discover the Art of Tea.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-charcoal/80 sm:text-lg">
              OCHA is a global destination for exceptional loose-leaf teas and
              botanical infusions&mdash;bringing together mist-kissed Himalayan
              gardens, Uji matcha terraces, Taiwanese mountain oolongs, and
              sun-warmed South African tisanes.
            </p>

            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <Link
                to="/shop"
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-forest px-7 py-3.5 text-sm font-medium tracking-[0.08em] text-soft-white transition-all duration-300 hover:bg-gold hover:text-forest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                <span>Explore Collection</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                to="/origins"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-forest/30 bg-soft-white px-7 py-3.5 text-sm font-medium tracking-[0.08em] text-forest transition-all duration-300 hover:border-gold hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                <span>Discover Our Origins</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <HeroBotanicalComposition />
          </div>
        </div>
      </section>

      {/* 2. TEA CATEGORIES */}
      <section
        aria-labelledby="categories-heading"
        className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
      >
        <SectionHeader
          id="categories-heading"
          eyebrow="Curated Styles"
          title="Explore Tea Categories"
          subtitle="From true Camellia sinensis harvests to naturally caffeine-free botanical and fruit tisanes, discover every style in our global pantry."
        />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <Link
              key={category.id}
              to={`/shop?category=${encodeURIComponent(category.slug)}`}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-sage/35 bg-soft-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-gold/70 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              <TeaImage
                src={category.image}
                alt={`${category.name} — ${category.classification}`}
                fallbackTitle={category.name}
                fallbackSubtitle={category.classification}
                aspectClass="aspect-[4/3]"
                tone="sage"
                imgClassName="group-hover:scale-105"
              />

              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-heading text-2xl font-semibold text-forest transition-colors duration-200 group-hover:text-gold">
                  {category.name}
                </h3>

                <p className="mt-2 flex-1 text-xs leading-relaxed text-charcoal/75 sm:text-sm">
                  {category.shortDescription}
                </p>

                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-forest transition-colors duration-200 group-hover:text-gold">
                  <span>View Collection</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. FEATURED TEAS */}
      <section
        aria-labelledby="featured-teas-heading"
        className="border-y border-sage/30 bg-soft-white/70 py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            id="featured-teas-heading"
            eyebrow="Seasonal Highlights"
            title="Featured Teas"
            subtitle="Signature harvests selected for their clarity, terroir character, and memorable aroma."
            align="left"
            action={
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-forest transition-colors duration-200 hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
              >
                <span>Browse All Teas</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            }
          />

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                categoryName={
                  categoryNameById[product.categoryId] ?? 'Specialty Tea'
                }
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE OCHA */}
      <section
        aria-labelledby="why-ocha-heading"
        className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
      >
        <SectionHeader
          id="why-ocha-heading"
          eyebrow="Our Philosophy"
          title="Why Choose OCHA"
          subtitle="Thoughtful curation meets transparent origin storytelling and practical brewing clarity."
        />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {BRAND_VALUES.map((value) => {
            const IconComponent = VALUE_ICON_MAP[value.icon] ?? Leaf
            return (
              <article
                key={value.id}
                className="flex flex-col rounded-2xl border border-sage/35 bg-soft-white p-6 transition-colors duration-300 hover:border-gold/60 sm:p-7"
              >
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-full border border-sage/50 bg-cream text-forest">
                  <IconComponent
                    className="h-5 w-5 text-gold"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </div>

                <h3 className="font-heading text-2xl font-semibold text-forest">
                  {value.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-charcoal/75">
                  {value.description}
                </p>
              </article>
            )
          })}
        </div>
      </section>

      {/* 5. GLOBAL TEA ORIGINS */}
      <section
        aria-labelledby="origins-heading"
        className="bg-forest py-16 text-cream sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            id="origins-heading"
            eyebrow="Global Terroirs"
            title="A World Steeped in Tea."
            subtitle="Every country has a story. Every cup has a journey."
            theme="dark"
          />

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {origins.map((origin) => (
              <Link
                key={origin.id}
                to={`/origins/${origin.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gold/25 bg-soft-white/5 transition-all duration-300 hover:-translate-y-1 hover:border-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                <TeaImage
                  src={origin.image}
                  alt={`Tea landscapes of ${origin.country}`}
                  fallbackTitle={origin.country}
                  fallbackSubtitle="Tea Origin"
                  aspectClass="aspect-[4/3]"
                  tone="gold"
                  imgClassName="group-hover:scale-105"
                />

                <div className="flex flex-1 flex-col p-5">
                  <div className="mb-1.5 flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-gold">
                    <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{origin.famousRegions[0]}</span>
                  </div>

                  <h3 className="font-heading text-2xl font-semibold text-cream transition-colors duration-200 group-hover:text-gold">
                    {origin.country}
                  </h3>

                  <p className="mt-2 line-clamp-3 flex-1 text-xs leading-relaxed text-cream/75 sm:text-sm">
                    {origin.introduction}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {origin.popularTeaTypes.slice(0, 2).map((teaType) => (
                      <span
                        key={teaType}
                        className="rounded-full border border-sage/30 bg-cream/8 px-2.5 py-0.5 text-[11px] text-cream/85"
                      >
                        {teaType}
                      </span>
                    ))}
                  </div>

                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-gold">
                    <span>Explore Origin</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-12 flex justify-center">
            <Link
              to="/origins"
              className="inline-flex items-center gap-2.5 rounded-full border border-gold/50 bg-gold/10 px-7 py-3.5 text-sm font-semibold text-cream transition-all duration-200 hover:border-gold hover:bg-gold hover:text-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-forest"
            >
              <span>Explore Interactive Origins Map</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. CUSTOMER REVIEWS (DEMO TESTIMONIALS) */}
      <section
        aria-labelledby="reviews-heading"
        className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
      >
        <SectionHeader
          id="reviews-heading"
          eyebrow="Tasting Notes & Sample Impressions"
          title="Customer Reviews"
          subtitle="Sample demo testimonials illustrating tasting impressions across our global catalogue."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {DEMO_TESTIMONIALS.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between rounded-2xl border border-sage/35 bg-soft-white p-6 shadow-xs sm:p-8"
            >
              <div>
                <div className="mb-4 flex items-center justify-between gap-2">
                  <Quote
                    className="h-6 w-6 text-gold"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <span className="rounded-full border border-sage/45 bg-cream px-3 py-0.5 text-[10px] font-medium uppercase tracking-[0.14em] text-forest/80">
                    {review.label}
                  </span>
                </div>

                <blockquote className="font-heading text-xl leading-relaxed text-forest sm:text-[1.35rem]">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
              </div>

              <div className="mt-6 border-t border-sage/25 pt-4">
                <p className="text-sm font-semibold text-charcoal">
                  {review.author}{' '}
                  <span className="font-normal text-charcoal/65">
                    &middot; {review.location}
                  </span>
                </p>
                <p className="mt-0.5 text-xs text-gold">
                  Tea tasted: {review.teaReferenced}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}

export default Home
