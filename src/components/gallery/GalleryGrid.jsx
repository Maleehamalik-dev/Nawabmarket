import { useState } from 'react'
import { motion } from 'framer-motion'

const galleryImages = [
  'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1000&q=80',
]

function GalleryGrid() {
  const [activeImage, setActiveImage] = useState(null)

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="grid gap-4 md:grid-cols-3">
        {galleryImages.map((image, index) => (
          <motion.button
            key={image}
            type="button"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: index * 0.04 }}
            onClick={() => setActiveImage(image)}
            className="group overflow-hidden rounded-2xl"
          >
            <img src={image} alt="Marketplace gallery" className="h-72 w-full object-cover transition duration-500 group-hover:scale-105" loading="lazy" />
          </motion.button>
        ))}
      </div>

      {activeImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4" onClick={() => setActiveImage(null)}>
          <img src={activeImage} alt="Expanded gallery" className="max-h-[80vh] max-w-4xl rounded-2xl object-cover" />
        </div>
      )}
    </section>
  )
}

export default GalleryGrid
