import { useState } from 'react'
import { X, ZoomIn } from 'lucide-react'
import { galleryItems } from '../data/mockData'

const CATEGORIES = ['All', ...new Set(galleryItems.map((g) => g.category))]

function formatDate(isoDate) {
  return new Date(isoDate).toLocaleDateString('en-GB', { month: 'short', year: 'numeric' })
}

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [lightbox, setLightbox] = useState(null)

  const filtered = activeCategory === 'All'
    ? galleryItems
    : galleryItems.filter((g) => g.category === activeCategory)

  return (
    <section id="gallery" className="py-20 bg-white">
      <div className="section-container">
        <h2 className="section-title">Gallery</h2>
        <div className="section-divider" />

        <div className="flex flex-wrap gap-2 mb-8">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-medium tracking-wide transition-colors ${
                activeCategory === cat
                  ? 'bg-kerala-green text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {filtered.map((item) => (
            <button
              key={item.id}
              onClick={() => setLightbox(item)}
              className="group relative aspect-square overflow-hidden rounded-xl bg-gray-100 focus:outline-none focus:ring-2 focus:ring-kerala-green"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
                <ZoomIn size={24} className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/60 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-white text-xs font-medium truncate">{item.title}</p>
                <p className="text-white/70 text-xs">{formatDate(item.date)}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            className="absolute top-4 right-4 text-white/70 hover:text-white"
            onClick={() => setLightbox(null)}
            aria-label="Close"
          >
            <X size={28} />
          </button>
          <div className="max-w-3xl w-full" onClick={(e) => e.stopPropagation()}>
            <img
              src={lightbox.image}
              alt={lightbox.title}
              className="w-full max-h-[75vh] object-contain rounded-xl"
            />
            <div className="mt-3 text-center">
              <p className="text-white font-medium">{lightbox.title}</p>
              <p className="text-white/50 text-sm">{formatDate(lightbox.date)} · {lightbox.category}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
