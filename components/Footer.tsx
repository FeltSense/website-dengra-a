import Link from 'next/link';
import { Phone, MapPin } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#1a1a1a] text-white">
      <div className="max-w-7xl mx-auto px-6 py-20 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-semibold text-white mb-4">
              Dengra Antonio
            </h3>
            <p className="text-gray-400 font-light leading-relaxed max-w-md">
              Tu socio inmobiliario de confianza en Buenos Aires con más de 13 años de experiencia, 
              ofreciendo servicios profesionales de compra, venta y alquiler de propiedades.
            </p>
          </div>

          {/* Navigation Links */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Navegación
            </h4>
            <ul className="space-y-3">
              <li>
                <Link 
                  href="#servicios" 
                  className="text-gray-400 hover:text-primary-500 transition-colors duration-200 font-light"
                >
                  Servicios
                </Link>
              </li>
              <li>
                <Link 
                  href="#nosotros" 
                  className="text-gray-400 hover:text-primary-500 transition-colors duration-200 font-light"
                >
                  Nosotros
                </Link>
              </li>
              <li>
                <Link 
                  href="#contacto" 
                  className="text-gray-400 hover:text-primary-500 transition-colors duration-200 font-light"
                >
                  Contacto
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Contacto
            </h4>
            <ul className="space-y-4">
              <li>
                <a 
                  href="tel:+541146042563" 
                  className="flex items-start gap-3 text-gray-400 hover:text-primary-500 transition-colors duration-200 group"
                >
                  <Phone className="w-5 h-5 mt-0.5 flex-shrink-0 text-primary-500" />
                  <span className="font-light">+54 11 4604-2563</span>
                </a>
              </li>
              <li>
                <a 
                  href="https://maps.google.com/?q=Guaminí+5380,+C1439HAR+Cdad.+Autónoma+de+Buenos+Aires,+Argentina" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-gray-400 hover:text-primary-500 transition-colors duration-200 group"
                >
                  <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0 text-primary-500" />
                  <span className="font-light leading-relaxed">
                    Guaminí 5380, C1439HAR<br />
                    Cdad. Autónoma de Buenos Aires<br />
                    Argentina
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="mt-16 pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm font-light">
              © {currentYear} Dengra Antonio. Todos los derechos reservados.
            </p>
            <p className="text-gray-500 text-sm font-light">
              Matrícula CUCICBA N° 1234
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}