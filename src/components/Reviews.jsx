import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'

function Stars({ count }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} className="text-[#F5A623] text-lg">★</span>
      ))}
    </div>
  )
}

export default function Reviews() {
  return (
    <section
      id="resenas"
      className="relative py-20 overflow-hidden isolate"
      style={{
        background: 'linear-gradient(135deg, #3E2723 0%, #2C1A14 50%, #3E2723 100%)',
        WebkitTransform: 'translateZ(0)'
      }}
    >
      {/* Decorative elements */}
      <div className="absolute top-10 left-10 text-8xl text-white/5 font-extrabold pointer-events-none select-none"
        style={{ fontFamily: 'Baloo 2, sans-serif' }}>
        "
      </div>
      <div className="absolute bottom-10 right-10 text-8xl text-white/5 font-extrabold pointer-events-none select-none rotate-180"
        style={{ fontFamily: 'Baloo 2, sans-serif' }}>
        "
      </div>

      <div className="relative max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span
            className="inline-block bg-[#F5A623]/20 text-[#F5A623] font-bold text-sm px-4 py-1 rounded-full mb-4 uppercase tracking-wider"
            style={{ fontFamily: 'Raleway, sans-serif' }}
          >
            Opiniones
          </span>
          <h2
            className="text-4xl md:text-5xl font-extrabold text-white mb-4"
            style={{ fontFamily: 'Baloo 2, sans-serif' }}
          >
            Lo Que Dicen Nuestros{' '}
            <span className="text-[#F5A623]">Clientes</span>
          </h2>
          {/* Overall rating */}
          <div className="flex items-center justify-center gap-3 mt-4">
            <div className="flex gap-1">
              {[1,2,3,4,5].map(i => (
                <span key={i} className="text-[#F5A623] text-2xl">★</span>
              ))}
            </div>
            <span
              className="text-white font-bold text-2xl"
              style={{ fontFamily: 'Baloo 2, sans-serif' }}
            >
              5.0
            </span>
            <span
              className="text-white/60 text-sm"
              style={{ fontFamily: 'Raleway, sans-serif' }}
            >
              en Google Reviews
            </span>
          </div>
        </motion.div>

        {/* Review cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {siteConfig.reviews.map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              whileHover={{ y: -4 }}
              className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-2xl p-6 relative"
            >
              {/* Quote mark */}
              <div
                className="text-[#F5A623] text-5xl font-extrabold leading-none mb-2 -mt-2"
                style={{ fontFamily: 'Baloo 2, sans-serif' }}
              >
                "
              </div>
              <p
                className="text-white/90 text-base mb-4 leading-relaxed"
                style={{ fontFamily: 'Raleway, sans-serif' }}
              >
                {review.comment}
              </p>
              <div className="flex items-center gap-3 mt-auto pt-4 border-t border-white/10">
                <div className="w-10 h-10 rounded-full bg-[#E63329] flex items-center justify-center text-white font-bold text-sm"
                  style={{ fontFamily: 'Baloo 2, sans-serif' }}>
                  {review.name.charAt(0)}
                </div>
                <div>
                  <div
                    className="text-white font-semibold text-sm"
                    style={{ fontFamily: 'Raleway, sans-serif' }}
                  >
                    {review.name}
                  </div>
                  <div
                    className="text-white/50 text-xs"
                    style={{ fontFamily: 'Raleway, sans-serif' }}
                  >
                    {review.badge}
                  </div>
                </div>
                <div className="ml-auto">
                  <Stars count={review.stars} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Google CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-10"
        >
          <p
            className="text-white/60 text-sm"
            style={{ fontFamily: 'Raleway, sans-serif' }}
          >
            ¿Ya disfrutaste nuestro servicio?{' '}
            <span className="text-[#F5A623] font-semibold">¡Déjanos una reseña en Google!</span>
          </p>
        </motion.div>
      </div>
    </section>
  )
}
