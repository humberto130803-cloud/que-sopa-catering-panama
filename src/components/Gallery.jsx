import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { siteConfig } from '../siteConfig'

export default function Gallery() {
  const [selected, setSelected] = useState(null)

  return (
    <section
      id="galeria"
      className="relative py-20 bg-[#FFF8F0] overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span
            className="inline-block bg-[#E63329]/10 text-[#E63329] font-bold text-sm px-4 py-1 rounded-full mb-4 uppercase tracking-wider"
            style={{ fontFamily: 'Raleway, sans-serif' }}
          >
            Galería
          </span>
          <h2
            className="text-4xl md:text-5xl font-extrabold text-[#3E2723] mb-4"
            style={{ fontFamily: 'Baloo 2, sans-serif' }}
          >
            ¡Mira lo que{' '}
            <span className="text-[#E63329]">Preparamos!</span>
          </h2>
          <p
            className="text-[#5D4037] text-lg max-w-xl mx-auto"
            style={{ fontFamily: 'Raleway, sans-serif' }}
          >
            Cada plato es una obra de arte culinaria panameña
          </p>
        </motion.div>

        {/* Masonry-style grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {siteConfig.photos.gallery.map((photo, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ scale: 1.03 }}
              onClick={() => setSelected(photo)}
              className={`relative overflow-hidden rounded-2xl cursor-pointer shadow-md group
                ${i === 0 || i === 3 ? 'row-span-2 col-span-1' : ''}
              `}
              style={{ minHeight: i === 0 || i === 3 ? '340px' : '200px' }}
            >
              <img
                src={photo.url}
                alt={photo.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                style={{ minHeight: 'inherit' }}
              />
              <div className="absolute inset-0 bg-[#2C1A14]/0 group-hover:bg-[#2C1A14]/40 transition-all duration-300 flex items-center justify-center">
                <span className="text-white text-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300">🔍</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
          >
            <motion.img
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              src={selected.url}
              alt={selected.alt}
              className="max-w-full max-h-[80dvh] rounded-2xl shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
            <button
              onClick={() => setSelected(null)}
              className="absolute top-4 right-4 text-white text-2xl bg-white/20 rounded-full w-10 h-10 flex items-center justify-center hover:bg-white/40 transition"
            >
              ✕
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
