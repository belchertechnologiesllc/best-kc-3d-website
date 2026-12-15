import { useEffect, useState } from 'react'
import { usePageTitle } from '../lib/usePageTitle'
import { floralCategories, portfolioImages } from '../lib/content'

export function FloralPortfolio() {
  usePageTitle('Floral Portfolio')
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  useEffect(() => {
    if (activeIndex === null) return
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setActiveIndex(null)
      if (e.key === 'ArrowRight') setActiveIndex((i) => (i === null ? i : (i + 1) % portfolioImages.length))
      if (e.key === 'ArrowLeft')
        setActiveIndex((i) => (i === null ? i : (i - 1 + portfolioImages.length) % portfolioImages.length))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [activeIndex])

  return (
    <section className="mx-auto max-w-6xl px-5 py-16">
      <h1 className="mb-3 text-3xl text-wine-800 md:text-4xl">Floral Portfolio</h1>
      <p className="mb-8 text-ink-700">
        Weddings, events and everyday arrangements designed by Kristin at BEST-KC in Liberty, MO.
      </p>

      <ul className="mb-10 flex flex-wrap gap-x-2 gap-y-1 text-sm text-mauve-500">
        {floralCategories.map((cat, i) => (
          <li key={cat} className="flex items-center gap-2">
            {i > 0 && <span className="text-mauve-300">·</span>}
            {cat}
          </li>
        ))}
      </ul>

      <div className="columns-2 gap-3 sm:columns-3 md:columns-4 [&>*]:mb-3">
        {portfolioImages.map((src, i) => (
          <button
            key={src}
            type="button"
            onClick={() => setActiveIndex(i)}
            className="block w-full overflow-hidden rounded focus-visible:outline-wine-700"
          >
            <img
              src={src}
              alt={`BEST-KC floral design, photo ${i + 1}`}
              loading="lazy"
              className="w-full object-cover transition-transform hover:scale-[1.03]"
            />
          </button>
        ))}
      </div>

      {activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Floral portfolio image viewer"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-ink-900/90 p-4"
          onClick={() => setActiveIndex(null)}
        >
          <button
            type="button"
            aria-label="Close"
            className="absolute right-5 top-5 text-3xl text-cream-50"
            onClick={() => setActiveIndex(null)}
          >
            ×
          </button>
          <button
            type="button"
            aria-label="Previous photo"
            className="absolute left-3 top-1/2 -translate-y-1/2 text-4xl text-cream-50 sm:left-6"
            onClick={(e) => {
              e.stopPropagation()
              setActiveIndex((i) => (i === null ? i : (i - 1 + portfolioImages.length) % portfolioImages.length))
            }}
          >
            ‹
          </button>
          <img
            src={portfolioImages[activeIndex]}
            alt={`BEST-KC floral design, photo ${activeIndex + 1}`}
            className="max-h-[85vh] max-w-[90vw] object-contain"
            onClick={(e) => e.stopPropagation()}
          />
          <button
            type="button"
            aria-label="Next photo"
            className="absolute right-3 top-1/2 -translate-y-1/2 text-4xl text-cream-50 sm:right-6"
            onClick={(e) => {
              e.stopPropagation()
              setActiveIndex((i) => (i === null ? i : (i + 1) % portfolioImages.length))
            }}
          >
            ›
          </button>
        </div>
      )}
    </section>
  )
}
