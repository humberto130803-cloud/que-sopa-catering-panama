import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url('${siteConfig.photos.hero}')` }}
      />
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#2C1A14]/80 via-[#3E2723]/70 to-[#2C1A14]/90" />

      {/* Decorative blobs */}
      <div className="absolute top-20 right-10 w-64 h-64 rounded-full bg-[#E63329]/20 blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 left-10 w-72 h-72 rounded-full bg-[#F5A623]/15 blur-3xl pointer-events-none" />

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 bg-[#E63329]/90 text-white text-sm font-semibold px-4 py-1.5 rounded-full mb-6"
          style={{ fontFamily: 'Raleway, sans-serif' }}
        >
          🔥 Asado Móvil en San Miguelito, Panamá
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="font-extrabold text-5xl md:text-7xl lg:text-8xl text-white mb-4 leading-tight"
          style={{ fontFamily: 'Baloo 2, sans-serif' }}
        >
          ¡Que{' '}
          <span className="text-[#F5A623]">Sopa!!</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="text-white/90 text-xl md:text-2xl mb-3 font-medium"
          style={{ fontFamily: 'Raleway, sans-serif' }}
        >
          Cocina Panameña Hecha en Casa
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="text-white/75 text-base md:text-lg mb-10 max-w-2xl mx-auto"
          style={{ fontFamily: 'Raleway, sans-serif' }}
        >
          Llevamos el sabor auténtico de Panamá directamente a tu evento.
          Asado a las brasas, catering completo y platos caseros que saben a hogar.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href={siteConfig.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-[#E63329] hover:bg-[#c42820] text-white font-bold px-8 py-4 rounded-full text-lg transition-all hover:scale-105 shadow-lg shadow-[#E63329]/30"
            style={{ fontFamily: 'Raleway, sans-serif' }}
          >
            📲 ¡Reserva tu Asado!
          </a>
          <a
            href="#servicios"
            className="inline-flex items-center justify-center gap-2 border-2 border-[#F5A623] text-[#F5A623] hover:bg-[#F5A623] hover:text-[#2C1A14] font-bold px-8 py-4 rounded-full text-lg transition-all"
            style={{ fontFamily: 'Raleway, sans-serif' }}
          >
            Ver Servicios
          </a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-6 h-10 border-2 border-white/40 rounded-full flex items-start justify-center pt-2"
          >
            <div className="w-1 h-2 bg-white/60 rounded-full" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
