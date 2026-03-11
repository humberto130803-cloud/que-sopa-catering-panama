import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'

export default function Location() {
  return (
    <section
      id="ubicacion"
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
            Dónde Estamos
          </span>
          <h2
            className="text-4xl md:text-5xl font-extrabold text-[#3E2723] mb-4"
            style={{ fontFamily: 'Baloo 2, sans-serif' }}
          >
            Nos Movemos{' '}
            <span className="text-[#E63329]">Hasta Ti</span>
          </h2>
          <p
            className="text-[#5D4037] text-lg max-w-xl mx-auto"
            style={{ fontFamily: 'Raleway, sans-serif' }}
          >
            Basados en San Miguelito, llevamos nuestro servicio a toda la Provincia de Panamá
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Map embed */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl overflow-hidden shadow-xl"
          >
            <iframe
              title="Ubicación Que Sopa"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d125370.02937174!2d-79.59847!3d9.07386!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8faca8b8e41ac1b7%3A0x20bc10a5db0e5b67!2sSan%20Miguelito%2C%20Panama!5e0!3m2!1ses!2sus!4v1700000000000!5m2!1ses!2sus"
              width="100%"
              height="350"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>

          {/* Contact info cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-5"
          >
            {[
              {
                icon: '📍',
                title: 'Dirección Base',
                value: 'San Miguelito, Provincia de Panamá',
              },
              {
                icon: '📞',
                title: 'Teléfono',
                value: siteConfig.phone,
                href: `tel:+507${siteConfig.phone.replace(/-/g, '')}`,
              },
              {
                icon: '💬',
                title: 'WhatsApp',
                value: '+507 6616-1792',
                href: siteConfig.whatsapp,
              },
              {
                icon: '🗓️',
                title: 'Disponibilidad',
                value: 'Consultar horarios y disponibilidad por WhatsApp',
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="flex items-start gap-4 bg-white rounded-xl p-5 shadow-sm border border-[#F5A623]/20"
              >
                <div className="text-3xl flex-shrink-0">{item.icon}</div>
                <div>
                  <div
                    className="text-[#E63329] font-bold text-sm uppercase tracking-wide mb-1"
                    style={{ fontFamily: 'Raleway, sans-serif' }}
                  >
                    {item.title}
                  </div>
                  {item.href ? (
                    <a
                      href={item.href}
                      target={item.href.startsWith('https') ? '_blank' : undefined}
                      rel="noopener noreferrer"
                      className="text-[#3E2723] font-semibold hover:text-[#E63329] transition-colors"
                      style={{ fontFamily: 'Raleway, sans-serif' }}
                    >
                      {item.value}
                    </a>
                  ) : (
                    <span
                      className="text-[#3E2723] font-semibold"
                      style={{ fontFamily: 'Raleway, sans-serif' }}
                    >
                      {item.value}
                    </span>
                  )}
                </div>
              </motion.div>
            ))}

            <a
              href={siteConfig.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1fbd58] text-white font-bold px-6 py-4 rounded-full w-full transition-all hover:scale-105 shadow-lg"
              style={{ fontFamily: 'Raleway, sans-serif' }}
            >
              💬 Escríbenos por WhatsApp
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
