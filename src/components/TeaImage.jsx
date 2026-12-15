import { useState } from 'react'
import { Leaf } from 'lucide-react'

const TONE_CLASSES = {
  forest: 'from-forest via-forest/95 to-charcoal text-cream',
  sage: 'from-sage/35 via-cream to-soft-white text-forest',
  cream: 'from-cream via-soft-white to-sage/25 text-forest',
  gold: 'from-forest/90 via-forest to-gold/30 text-cream',
}

function TeaImage({
  src,
  alt,
  fallbackTitle,
  fallbackSubtitle,
  badgeText,
  aspectClass = 'aspect-[4/3]',
  tone = 'sage',
  className = '',
  imgClassName = '',
}) {
  const [failedSrc, setFailedSrc] = useState(null)
  const hasError = !src || failedSrc === src
  const toneClasses = TONE_CLASSES[tone] ?? TONE_CLASSES.sage
  const isDarkTone = tone === 'forest' || tone === 'gold'

  return (
    <div
      className={`relative overflow-hidden bg-cream ${
        hasError ? `bg-gradient-to-br ${toneClasses}` : ''
      } ${aspectClass} ${className}`}
    >
      {hasError ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center p-6 text-center"
        >
          <div
            className={`mb-3 flex h-12 w-12 items-center justify-center rounded-full border ${
              isDarkTone
                ? 'border-gold/45 bg-soft-white/10 text-gold'
                : 'border-sage/60 bg-soft-white/85 text-gold'
            }`}
          >
            <Leaf className="h-5 w-5" strokeWidth={1.5} />
          </div>

          {fallbackSubtitle && (
            <span
              className={`mb-1 text-[10px] font-semibold uppercase tracking-[0.22em] ${
                isDarkTone ? 'text-gold/90' : 'text-gold'
              }`}
            >
              {fallbackSubtitle}
            </span>
          )}

          {fallbackTitle && (
            <span
              className={`font-heading text-lg font-medium leading-snug sm:text-xl ${
                isDarkTone ? 'text-cream/90' : 'text-forest/90'
              }`}
            >
              {fallbackTitle}
            </span>
          )}

          <div
            className={`pointer-events-none absolute inset-3 rounded-lg border ${
              isDarkTone ? 'border-gold/20' : 'border-sage/30'
            }`}
          />
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          onError={() => setFailedSrc(src)}
          className={`h-full w-full object-cover object-center transition-transform duration-500 ${imgClassName}`}
        />
      )}

      {badgeText && (
        <span className="absolute top-3 left-3 z-20 rounded-full border border-sage/40 bg-soft-white/95 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-forest shadow-xs backdrop-blur-xs">
          {badgeText}
        </span>
      )}
    </div>
  )
}

export default TeaImage
