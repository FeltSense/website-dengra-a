'use client'

import Image from 'next/image'
import { Home, Key, FileText, TrendingUp, Shield, Users } from 'lucide-react'

export default function Services() {
  const services = [
    {
      icon: Home,
      title: 'Compra de Propiedades',
      description: 'Te ayudamos a encontrar la propiedad ideal que se ajuste a tus necesidades y presupuesto. Asesoramiento integral en todo el proceso de compra.',
      features: ['Búsqueda personalizada', 'Análisis de mercado', 'Negociación de precio']
    },
    {
      icon: Key,
      title: 'Venta de Propiedades',
      description: 'Maximizamos el valor de tu propiedad con estrategias de marketing efectivas y una red amplia de compradores potenciales.',
      features: ['Tasación profesional', 'Marketing digital', 'Visitas coordinadas']
    },
    {
      icon: FileText,
      title: 'Alquileres',
      description: 'Gestionamos alquileres temporales y permanentes con contratos claros y administración confiable de tu inversión.',
      features: ['Contratos legales', 'Selección de inquilinos', 'Administración integral']
    },
    {
      icon: TrendingUp,
      title: 'Inversiones',
      description: 'Asesoramiento especializado para invertir en el mercado inmobiliario de Buenos Aires con análisis de rentabilidad.',
      features: ['Análisis de ROI', 'Oportunidades exclusivas', 'Proyección de valorización']
    },
    {
      icon: Shield,
      title: 'Asesoría Legal',
      description: 'Acompañamiento legal completo en todas tus operaciones inmobiliarias para garantizar transacciones seguras.',
      features: ['Revisión de documentos', 'Trámites notariales', 'Asesoría jurídica']
    },
    {
      icon: Users,
      title: 'Tasaciones',
      description: 'Valuaciones profesionales de propiedades basadas en análisis de mercado y más de 13 años de experiencia en Buenos Aires.',
      features: ['Informes detallados', 'Comparativas de mercado', 'Certificación profesional']
    }
  ]

  return (
    <section id="services" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-2xl mb-20">
          <h2 className="text-4xl lg:text-5xl font-light text-gray-900 mb-6">
            Servicios que <span className="font-semibold text-primary-500">transforman tu experiencia inmobiliaria</span>
          </h2>
          <p className="text-lg text-gray-600 font-light">
            Más de 13 años de experiencia en el mercado de Buenos Aires nos respaldan. Ofrecemos soluciones integrales para cada etapa de tu proyecto inmobiliario.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 mb-32">
          <div className="relative h-[400px] lg:h-[500px] rounded-lg overflow-hidden shadow-md">
            <Image
              src="/images/servicios-feature-1770753067820.png"
              alt="Servicios inmobiliarios profesionales"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>

          <div className="flex flex-col justify-center space-y-8">
            <div className="space-y-4">
              <div className="inline-block px-4 py-1 bg-primary-50 text-primary-600 text-sm font-medium rounded-full">
                Compromiso Total
              </div>
              <h3 className="text-3xl font-light text-gray-900">
                Tu éxito es <span className="font-semibold">nuestro éxito</span>
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Cada cliente es único y merece una atención personalizada. Nuestro equipo trabaja con dedicación para entender tus objetivos y convertirlos en realidad.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary-100 flex items-center justify-center flex-shrink-0">
                  <Shield className="w-6 h-6 text-primary-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Transparencia Total</h4>
                  <p className="text-gray-600 text-sm">Sin sorpresas, sin letra chica. Información clara en cada paso del proceso.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-secondary-100 flex items-center justify-center flex-shrink-0">
                  <Users className="w-6 h-6 text-secondary-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Atención Personalizada</h4>
                  <p className="text-gray-600 text-sm">Un asesor dedicado que conoce tus necesidades y está disponible cuando lo necesitás.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {services.map((service, index) => (
            <div
              key={index}
              className="group p-8 bg-gray-50 rounded-lg hover:bg-white hover:shadow-md transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-lg bg-primary-100 flex items-center justify-center mb-6 group-hover:bg-primary-500 transition-colors">
                <service.icon className="w-7 h-7 text-primary-600 group-hover:text-white transition-colors" />
              </div>
              
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {service.title}
              </h3>
              
              <p className="text-gray-600 mb-6 leading-relaxed">
                {service.description}
              </p>

              <ul className="space-y-2">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center text-sm text-gray-600">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent-500 mr-3"></span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="relative h-[300px] lg:h-[400px] rounded-lg overflow-hidden shadow-md">
          <Image
            src="/images/servicios-feature-1770753069169.png"
            alt="Equipo profesional de Dengra Antonio"
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900/80 to-gray-900/40 flex items-center">
            <div className="max-w-2xl px-8 lg:px-16">
              <h3 className="text-3xl lg:text-4xl font-light text-white mb-4">
                ¿Listo para dar el siguiente paso?
              </h3>
              <p className="text-gray-200 mb-8 text-lg font-light">
                Charlemos sobre tu proyecto y descubrí cómo podemos ayudarte a alcanzar tus objetivos inmobiliarios.
              </p>
              <a
                href="#contact"
                className="inline-block px-8 py-4 bg-primary-500 text-white font-medium rounded-lg hover:bg-primary-600 transition-colors shadow-lg"
              >
                Contactanos Ahora
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}