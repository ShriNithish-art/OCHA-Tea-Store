import { useMemo, useState } from 'react'
import { Compass, Maximize2, Minimize2 } from 'lucide-react'
import worldMapData from '../data/worldMapPaths.json'

const WORLD_VIEWBOX = worldMapData.viewBox || '0 0 1000 520'
const TEA_BELT_VIEWBOX = '475 75 455 315'

function TeaOriginsMap({ origins = [], selectedSlug, onSelectOrigin }) {
  const [hoveredId, setHoveredId] = useState(null)
  const [focusedId, setFocusedId] = useState(null)
  const [isZoomed, setIsZoomed] = useState(false)

  const originById = useMemo(
    () =>
      origins.reduce((acc, origin) => {
        acc[origin.id] = origin
        return acc
      }, {}),
    [origins]
  )

  const activeOrigin = useMemo(() => {
    if (hoveredId && originById[hoveredId]) {
      return originById[hoveredId]
    }
    return (
      origins.find((origin) => origin.slug === selectedSlug) ??
      origins[0] ??
      null
    )
  }, [hoveredId, originById, origins, selectedSlug])

  const handleKeySelect = (event, slug) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      onSelectOrigin(slug)
    }
  }

  return (
    <div className="rounded-2xl border border-sage/40 bg-soft-white p-4 shadow-xs sm:p-6">
      {/* Map Controls & Active Country Readout */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-sage/50 bg-cream text-forest">
            <Compass className="h-4 w-4 text-gold" aria-hidden="true" />
          </span>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">
              Interactive Tea Atlas
            </p>
            <p className="text-xs text-charcoal/75" aria-live="polite">
              {hoveredId && activeOrigin
                ? `Previewing: ${activeOrigin.country}`
                : activeOrigin
                  ? `Selected: ${activeOrigin.country}`
                  : 'Select a highlighted tea nation'}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setIsZoomed((prev) => !prev)}
          aria-pressed={isZoomed}
          className="inline-flex items-center gap-1.5 rounded-full border border-sage/50 bg-cream px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-forest transition-colors hover:border-gold hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
        >
          {isZoomed ? (
            <>
              <Minimize2 className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
              <span>Full World View</span>
            </>
          ) : (
            <>
              <Maximize2 className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
              <span>Focus Tea Regions</span>
            </>
          )}
        </button>
      </div>

      {/* Geographically Accurate Natural Earth SVG Map */}
      <div className="relative overflow-hidden rounded-xl border border-sage/30 bg-[#F3EFE4]">
        <svg
          viewBox={isZoomed ? TEA_BELT_VIEWBOX : WORLD_VIEWBOX}
          role="group"
          aria-label="Interactive world map highlighting eight tea-producing nations: India, China, Japan, Sri Lanka, Taiwan, Nepal, Kenya, and South Africa"
          className="block h-auto w-full select-none transition-all duration-300"
        >
          {/* Subtle cartographic latitude lines */}
          <g aria-hidden="true" stroke="#A8B7A0" strokeOpacity="0.22" strokeWidth="0.6">
            <line x1="0" y1="130" x2="1000" y2="130" strokeDasharray="3 4" />
            <line x1="0" y1="255" x2="1000" y2="255" />
            <line x1="0" y1="380" x2="1000" y2="380" strokeDasharray="3 4" />
          </g>

          {/* Non-featured world countries */}
          <g aria-hidden="true">
            {worldMapData.backgroundCountries.map((country, idx) => (
              <path
                key={`${country.iso}-${idx}`}
                d={country.d}
                fill="#E2E5DC"
                stroke="#F7F3E9"
                strokeWidth={isZoomed ? '0.45' : '0.6'}
              />
            ))}
          </g>

          {/* Eight Interactive Tea Origin Countries */}
          <g>
            {worldMapData.originCountries.map((geoCountry) => {
              const origin = originById[geoCountry.id]
              if (!origin) return null

              const isSelected = origin.slug === selectedSlug
              const isHovered = hoveredId === origin.id
              const isFocused = focusedId === origin.id
              const markerRadius = isZoomed ? 3.5 : 4.5
              const hitRadius = isZoomed ? 10 : 14

              return (
                <g
                  key={origin.id}
                  role="button"
                  tabIndex={0}
                  aria-label={`Select ${origin.country} tea origin`}
                  aria-pressed={isSelected}
                  onClick={() => onSelectOrigin(origin.slug)}
                  onKeyDown={(event) => handleKeySelect(event, origin.slug)}
                  onMouseEnter={() => setHoveredId(origin.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onFocus={() => {
                    setHoveredId(origin.id)
                    setFocusedId(origin.id)
                  }}
                  onBlur={() => {
                    setHoveredId(null)
                    setFocusedId(null)
                  }}
                  className="cursor-pointer focus:outline-none"
                >
                  <path
                    d={geoCountry.d}
                    fill={
                      isSelected
                        ? '#B99455'
                        : isHovered
                          ? '#173D32'
                          : '#2E5B4C'
                    }
                    fillOpacity={isSelected ? 0.92 : isHovered ? 0.9 : 0.72}
                    stroke={isSelected ? '#173D32' : isHovered ? '#B99455' : '#F7F3E9'}
                    strokeWidth={
                      isSelected || isHovered
                        ? isZoomed
                          ? '1.1'
                          : '1.35'
                        : isZoomed
                          ? '0.55'
                          : '0.75'
                    }
                    className="transition-colors duration-200"
                  />

                  {/* Generous invisible hit halo for smaller islands/nations */}
                  <circle
                    cx={geoCountry.cx}
                    cy={geoCountry.cy}
                    r={hitRadius}
                    fill="transparent"
                  />

                  {/* Keyboard focus ring */}
                  {isFocused && (
                    <circle
                      cx={geoCountry.cx}
                      cy={geoCountry.cy}
                      r={markerRadius * 2.6}
                      fill="none"
                      stroke="#B99455"
                      strokeWidth={isZoomed ? '1.1' : '1.4'}
                      strokeDasharray="2.5 2"
                    />
                  )}

                  {/* Selected pulse ring */}
                  {isSelected && (
                    <circle
                      cx={geoCountry.cx}
                      cy={geoCountry.cy}
                      r={markerRadius * 2}
                      fill="none"
                      stroke="#173D32"
                      strokeWidth={isZoomed ? '0.9' : '1.15'}
                      strokeOpacity="0.65"
                    />
                  )}

                  {/* Botanical marker pin */}
                  <circle
                    cx={geoCountry.cx}
                    cy={geoCountry.cy}
                    r={markerRadius}
                    fill={isSelected ? '#173D32' : '#FFFEFA'}
                    stroke={isSelected ? '#FFFEFA' : '#B99455'}
                    strokeWidth={isZoomed ? '1' : '1.25'}
                  />
                </g>
              )
            })}
          </g>

          {/* Top overlay layer so hovered/selected country labels are never occluded by adjacent country paths */}
          <g pointerEvents="none">
            {worldMapData.originCountries.map((geoCountry) => {
              const origin = originById[geoCountry.id]
              if (!origin) return null

              const isSelected = origin.slug === selectedSlug
              const isHovered = hoveredId === origin.id
              if (!isSelected && !isHovered) return null

              const pillHeight = isZoomed ? 14 : 17
              const pillWidth = isZoomed
                ? Math.max(40, Math.round(origin.country.length * 4.8 + 16))
                : Math.max(48, Math.round(origin.country.length * 5.8 + 18))

              // Offset India's label left of its marker so Nepal's nearby marker remains unobstructed
              const placeLeft = geoCountry.id === 'india'
              const pillX = placeLeft
                ? geoCountry.cx - pillWidth - (isZoomed ? 7 : 9)
                : geoCountry.cx - pillWidth / 2
              const pillY = placeLeft
                ? geoCountry.cy - pillHeight / 2
                : geoCountry.cy - (isZoomed ? 20 : 24)
              const textX = pillX + pillWidth / 2
              const textY = pillY + (isZoomed ? 9.5 : 11.5)

              return (
                <g key={`${origin.id}-label`}>
                  <rect
                    x={pillX}
                    y={pillY}
                    width={pillWidth}
                    height={pillHeight}
                    rx={pillHeight / 2}
                    fill="#173D32"
                    stroke="#B99455"
                    strokeWidth="0.7"
                  />
                  <text
                    x={textX}
                    y={textY}
                    textAnchor="middle"
                    fill="#FFFEFA"
                    fontSize={isZoomed ? '7.5' : '9'}
                    fontWeight="600"
                    letterSpacing="0.04em"
                  >
                    {origin.country}
                  </text>
                </g>
              )
            })}
          </g>
        </svg>
      </div>

      {/* Legend + Accessible Quick-Select Country Buttons (essential on small screens) */}
      <div className="mt-4 flex flex-col gap-4 border-t border-sage/25 pt-4">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] text-charcoal/70">
          <span className="inline-flex items-center gap-1.5">
            <span
              aria-hidden="true"
              className="h-3 w-3 rounded-sm bg-[#B99455] ring-1 ring-forest"
            />
            <span>Selected Origin</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span
              aria-hidden="true"
              className="h-3 w-3 rounded-sm bg-[#2E5B4C]"
            />
            <span>OCHA Tea Origin</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span
              aria-hidden="true"
              className="h-3 w-3 rounded-sm bg-[#E2E5DC]"
            />
            <span>Other Regions</span>
          </span>
        </div>

        <div
          role="group"
          aria-label="Select tea origin country"
          className="flex flex-wrap gap-2"
        >
          {origins.map((origin) => {
            const isSelected = origin.slug === selectedSlug
            return (
              <button
                key={origin.id}
                type="button"
                onClick={() => onSelectOrigin(origin.slug)}
                aria-pressed={isSelected}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
                  isSelected
                    ? 'border-forest bg-forest text-soft-white'
                    : 'border-sage/45 bg-cream text-forest hover:border-gold hover:text-gold'
                }`}
              >
                {origin.country}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default TeaOriginsMap
