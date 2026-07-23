import { useState } from 'react'
import Lightbox from '../components/gallery/Lightbox'

const galleryImages = [
  'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1200&q=80',
]

function Gallery() {
  const [activeImage, setActiveImage] = useState(null)

  return (
    <div className="mx-auto max-w-7xl px-4 py-28 sm:px-6 lg:px-8">
      <div className="mb-8 text-center">
        <h1 className="text-4xl font-semibold text-slate-900">Gallery</h1>
        <p className="mt-3 text-slate-600">A visual showcase of the market, food spots, and commercial atmosphere.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {galleryImages.map((image, index) => (
          <button key={`${image}-${index}`} type="button" onClick={() => setActiveImage(image)} className="group overflow-hidden rounded-2xl">
            <img src={image} alt="Gallery view" className="h-72 w-full object-cover transition duration-500 group-hover:scale-105" loading="lazy" />
          </button>
        ))}
      </div>

      <Lightbox image={activeImage} onClose={() => setActiveImage(null)} />
    </div>
  )
}

export default Gallery
