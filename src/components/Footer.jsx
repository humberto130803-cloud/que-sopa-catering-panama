import { siteConfig } from '../siteConfig'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-[#1A0F0B] py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3
              className="text-[#F5A623] font-extrabold text-2xl mb-3"
              style={{ fontFamily: 'Baloo 2, sans-serif' }}
            >
              ¡Que Sopa!!
            </h3>
            <p
              className="text-white/60 text-sm leading-relaxed mb-4"
              style={{ fontFamily: 'Raleway, sans-serif' }}
            >
              Servicio de asado móvil y catering panameño hecho con amor.
              Llevamos el sabor de casa a tu evento.
            </p>
            <a
              href={siteConfig.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] text-white text-sm font-semibold px-4 py-2 rounded-full hover:bg-[#1fbd58] transition-colors"
              style={{ fontFamily: 'Raleway, sans-serif' }}
            >
              💬 WhatsApp
            </a>
          </div>

          {/* Links */}
          <div>
            <h4
              className="text-white font-bold mb-4 uppercase tracking-wide text-sm"
              style={{ fontFamily: 'Raleway, sans-serif' }}
            >
              Navegación
            </h4>
            <ul className="space-y-2">
              {siteConfig.navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/50 hover:text-[#F5A623] text-sm transition-colors"
                    style={{ fontFamily: 'Raleway, sans-serif' }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4
              className="text-white font-bold mb-4 uppercase tracking-wide text-sm"
              style={{ fontFamily: 'Raleway, sans-serif' }}
            >
              Contacto
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-white/60 text-sm" style={{ fontFamily: 'Raleway, sans-serif' }}>
                <span>📍</span>
                <span>San Miguelito, Provincia de Panamá</span>
              </li>
              <li className="flex items-start gap-2 text-sm" style={{ fontFamily: 'Raleway, sans-serif' }}>
                <span>📞</span>
                <a href={`tel:+507${siteConfig.phone.replace(/-/g, '')}`} className="text-white/60 hover:text-[#F5A623] transition-colors">
                  {siteConfig.phone}
                </a>
              </li>
              <li className="flex items-start gap-2 text-sm" style={{ fontFamily: 'Raleway, sans-serif' }}>
                <span>💬</span>
                <a href={siteConfig.whatsapp} target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-[#F5A623] transition-colors">
                  +507 6616-1792 (WhatsApp)
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-3">
          <p
            className="text-white/40 text-xs text-center"
            style={{ fontFamily: 'Raleway, sans-serif' }}
          >
            © {currentYear} ¡Que Sopa!! — Todos los derechos reservados
          </p>
          <p
            className="text-white/40 text-xs text-center"
            style={{ fontFamily: 'Raleway, sans-serif' }}
          >
            Desarrollado por{' '}
            <a
              href="https://axiomsais.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#F5A623] hover:text-white transition-colors font-semibold"
            >
              Axiom Software & AI Solutions
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
