import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'

const stats = [
  { icon: '⭐', value: '5.0', label: 'Calificación Google' },
  { icon: '😊', value: '100%', label: 'Clientes satisfechos' },
  { icon: '📍', value: 'San Miguelito', label: 'Provincia de Panamá' },
  { icon: '🍖', value: '¡A domicilio!', label: 'Llevamos el asador a ti' },
]

export default function TrustBar() {
  return (
    <section className="relative bg-[#E63329] py-10 overflow-hidden">
      <div className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,0.1) 10px, rgba(255,255,255,0.1) 20px)'
        }}
      />
      <div className="relative max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center"
            >
              <div className="text-3xl mb-1">{stat.icon}</div>
              <div
                className="text-white font-extrabold text-xl md:text-2xl"
                style={{ fontFamily: 'Baloo 2, sans-serif' }}
              >
                {stat.value}
              </div>
              <div
                className="text-white/80 text-sm"
                style={{ fontFamily: 'Raleway, sans-serif' }}
              >
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
