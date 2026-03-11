import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'

export default function About() {
  return (
    <section
      id="nosotros"
      className="relative py-20 bg-[#FFF8F0] overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Decorative diagonal shape */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-[#F5A623]/10 skew-x-[-8deg] translate-x-1/4 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={siteConfig.photos.about}
                alt="Asado panameño"
                className="w-full h-80 md:h-[450px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2C1A14]/50 to-transparent" />
            </div>
            {/* Floating badge */}
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4, type: 'spring' }}
              className="absolute -bottom-5 -right-5 bg-[#E63329] text-white rounded-2xl p-4 shadow-xl"
            >
              <div
                className="text-3xl font-extrabold"
                style={{ fontFamily: 'Baloo 2, sans-serif' }}
              >
                ⭐ 5.0
              </div>
              <div className="text-xs text-white/80" style={{ fontFamily: 'Raleway, sans-serif' }}>
                en Google
              </div>
            </motion.div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <span
              className="inline-block bg-[#F5A623]/20 text-[#E63329] font-bold text-sm px-4 py-1 rounded-full mb-4 uppercase tracking-wider"
              style={{ fontFamily: 'Raleway, sans-serif' }}
            >
              Sobre Nosotros
            </span>
            <h2
              className="text-4xl md:text-5xl font-extrabold text-[#3E2723] mb-6 leading-tight"
              style={{ fontFamily: 'Baloo 2, sans-serif' }}
            >
              El Sabor de Casa,
              <span className="text-[#E63329]"> en Tu Evento</span>
            </h2>
            <p
              className="text-[#5D4037] text-lg mb-5 leading-relaxed"
              style={{ fontFamily: 'Raleway, sans-serif' }}
            >
              Somos un servicio de asado móvil y catering basado en San Miguelito,
              Panamá. Nuestra pasión es llevar la cocina panameña auténtica — esa que
              huele a hogar, sabe a familia y une a la gente — directamente a tu evento.
            </p>
            <p
              className="text-[#5D4037] text-lg mb-8 leading-relaxed"
              style={{ fontFamily: 'Raleway, sans-serif' }}
            >
              Desde asados a las brasas hasta catering completo, trabajamos con el
              corazón para que cada bocado sea una experiencia memorable. No somos un
              restaurante de lujo — somos la abuela en acción, con sabor y calidez
              panameña de verdad.
            </p>

            <div className="grid grid-cols-2 gap-4 mb-8">
              {[
                { icon: '🫂', label: 'Trato familiar' },
                { icon: '🌿', label: 'Ingredientes frescos' },
                { icon: '💰', label: 'Precio accesible' },
                { icon: '🏆', label: 'Calidad garantizada' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2">
                  <span className="text-xl">{item.icon}</span>
                  <span
                    className="text-[#3E2723] font-semibold text-sm"
                    style={{ fontFamily: 'Raleway, sans-serif' }}
                  >
                    {item.label}
                  </span>
                </div>
              ))}
            </div>

            <a
              href={siteConfig.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#E63329] hover:bg-[#c42820] text-white font-bold px-6 py-3 rounded-full transition-all hover:scale-105 shadow-md"
              style={{ fontFamily: 'Raleway, sans-serif' }}
            >
              📲 Contáctanos
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
