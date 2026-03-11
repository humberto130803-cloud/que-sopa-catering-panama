import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { siteConfig } from '../siteConfig'

function FAQItem({ faq, isOpen, onToggle }) {
  return (
    <div className="border border-[#5D4037]/30 rounded-xl overflow-hidden">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between p-5 text-left bg-[#3E2723] hover:bg-[#4a2e25] transition-colors"
      >
        <span
          className="text-white font-semibold text-base pr-4"
          style={{ fontFamily: 'Raleway, sans-serif' }}
        >
          {faq.question}
        </span>
        <motion.span
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.2 }}
          className="text-[#F5A623] text-xl flex-shrink-0 font-bold"
        >
          +
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: 'auto' }}
            exit={{ height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p
              className="px-5 pb-5 pt-3 text-white/75 leading-relaxed bg-[#2C1A14]"
              style={{ fontFamily: 'Raleway, sans-serif' }}
            >
              {faq.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section
      id="faq"
      className="relative py-20 bg-[#2C1A14] overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      <div className="max-w-4xl mx-auto px-4">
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
            Preguntas Frecuentes
          </span>
          <h2
            className="text-4xl md:text-5xl font-extrabold text-white mb-4"
            style={{ fontFamily: 'Baloo 2, sans-serif' }}
          >
            ¿Tienes{' '}
            <span className="text-[#F5A623]">Dudas?</span>
          </h2>
          <p
            className="text-white/60 text-lg"
            style={{ fontFamily: 'Raleway, sans-serif' }}
          >
            Respondemos las preguntas más comunes sobre nuestro servicio
          </p>
        </motion.div>

        <div className="space-y-3">
          {siteConfig.faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
            >
              <FAQItem
                faq={faq}
                isOpen={openIndex === i}
                onToggle={() => setOpenIndex(openIndex === i ? null : i)}
              />
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-10"
        >
          <p
            className="text-white/60 mb-4"
            style={{ fontFamily: 'Raleway, sans-serif' }}
          >
            ¿Tu pregunta no está aquí?
          </p>
          <a
            href={siteConfig.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#E63329] hover:bg-[#c42820] text-white font-bold px-6 py-3 rounded-full transition-all hover:scale-105"
            style={{ fontFamily: 'Raleway, sans-serif' }}
          >
            📲 Pregúntanos por WhatsApp
          </a>
        </motion.div>
      </div>
    </section>
  )
}
