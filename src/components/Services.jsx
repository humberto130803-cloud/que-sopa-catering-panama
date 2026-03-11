import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'

export default function Services() {
  return (
    <section
      id="servicios"
      className="relative py-20 bg-[#2C1A14] overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background texture */}
      <div
        className="absolute inset-0 opacity-5 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}
      />

      <div className="relative max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span
            className="inline-block bg-[#E63329]/20 text-[#F5A623] font-bold text-sm px-4 py-1 rounded-full mb-4 uppercase tracking-wider"
            style={{ fontFamily: 'Raleway, sans-serif' }}
          >
            Lo Que Ofrecemos
          </span>
          <h2
            className="text-4xl md:text-5xl font-extrabold text-white mb-4"
            style={{ fontFamily: 'Baloo 2, sans-serif' }}
          >
            Nuestros <span className="text-[#F5A623]">Servicios</span>
          </h2>
          <p
            className="text-white/70 text-lg max-w-2xl mx-auto"
            style={{ fontFamily: 'Raleway, sans-serif' }}
          >
            Del asador a tu mesa — todo lo que necesitas para un evento delicioso e inolvidable
          </p>
        </motion.div>

        {/* Asymmetric grid: 3 cols on desktop, 2 on tablet, 1 on mobile */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {siteConfig.services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -6, scale: 1.02 }}
              className={`relative rounded-2xl p-7 transition-all cursor-default
                ${i === 0 ? 'bg-[#E63329] text-white lg:col-span-1' : ''}
                ${i === 1 ? 'bg-[#F5A623] text-[#2C1A14]' : ''}
                ${i === 2 ? 'bg-[#3E2723] border border-white/10 text-white' : ''}
                ${i === 3 ? 'bg-[#3E2723] border border-white/10 text-white' : ''}
                ${i === 4 ? 'bg-[#2ECC71]/90 text-[#2C1A14]' : ''}
                ${i === 5 ? 'bg-[#3E2723] border border-[#F5A623]/30 text-white' : ''}
              `}
            >
              <div className="text-4xl mb-4">{service.icon}</div>
              <h3
                className="font-extrabold text-xl mb-3"
                style={{ fontFamily: 'Baloo 2, sans-serif' }}
              >
                {service.title}
              </h3>
              <p
                className="text-sm leading-relaxed opacity-90"
                style={{ fontFamily: 'Raleway, sans-serif' }}
              >
                {service.description}
              </p>
              {/* Decorative circle */}
              <div className="absolute top-4 right-4 w-16 h-16 rounded-full bg-white/10 pointer-events-none" />
            </motion.div>
          ))}
        </div>

        {/* CTA below services */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-12"
        >
          <a
            href={siteConfig.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#F5A623] hover:bg-[#e09510] text-[#2C1A14] font-bold px-8 py-4 rounded-full text-lg transition-all hover:scale-105 shadow-lg"
            style={{ fontFamily: 'Raleway, sans-serif' }}
          >
            🍖 ¡Quiero Contratar!
          </a>
        </motion.div>
      </div>
    </section>
  )
}
