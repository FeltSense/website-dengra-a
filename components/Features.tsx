'use client'

import { Building2, MapPin, Users, FileCheck, Star, TrendingUp } from 'lucide-react'
import Image from 'next/image'

export default function Features() {
  const features = [
    {
      icon: TrendingUp,
      title: 'Más de 13 años de experiencia',
      description: 'Trayectoria consolidada en el mercado inmobiliario de Buenos Aires, brindando soluciones confiables.',
      image: '/images/servicios-feature-1770753057142.png'
    },
    {
      icon: MapPin,
      title: 'Conocimiento del mercado local',
      description: 'Dominio profundo de las zonas, precios y oportunidades en Buenos Aires y alrededores.',
      image: null
    },
    {
      icon: Users,
      title: 'Atención personalizada',
      description: 'Servicio profesional adaptado a tus necesidades específicas en cada etapa del proceso.',
      image: null
    },
    {
      icon: FileCheck,
      title: 'Asesoramiento integral',
      description: 'Te acompañamos desde la búsqueda inicial hasta el cierre exitoso de la operación.',
      image: '/images/servicios-feature-1770753059772.png'
    },
    {
      icon: Building2,
      title: 'Ubicación estratégica',
      description: 'Oficina en el corazón de Buenos Aires para estar cerca de vos cuando nos necesites.',
      image: null
    },
    {
      icon: Star,
      title: 'Clientes satisfechos',
      description: 'Calificación de 3.9/5 estrellas que respalda nuestro compromiso con la excelencia.',
      image: null
    }
  ]

  return (
    <section id="features" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-semibold text-gray-900 mb-6">
            Por qué elegir Dengra Antonio
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto font-light">
            Tu socio inmobiliario de confianza que combina experiencia, conocimiento local y atención profesional
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative bg-white border border-gray-100 rounded-2xl p-8 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              {feature.image ? (
                <div className="relative h-48 -mx-8 -mt-8 mb-6 rounded-t-2xl overflow-hidden bg-gray-50">
                  <Image
                    src={feature.image}
                    alt={feature.title}
                    fill
                    className="object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-300"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-white/60 to-transparent"></div>
                  <div className="absolute bottom-4 left-6 w-14 h-14 rounded-xl bg-primary-500 flex items-center justify-center shadow-md">
                    <feature.icon className="w-7 h-7 text-white" />
                  </div>
                </div>
              ) : (
                <div className="w-14 h-14 rounded-xl bg-primary-500 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
              )}

              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 font-light leading-relaxed">
                {feature.description}
              </p>

              <div className="absolute top-8 right-8 w-2 h-2 rounded-full bg-primary-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-gray-50 rounded-full">
            <Star className="w-5 h-5 text-accent-500 fill-accent-500" />
            <span className="text-gray-700 font-light">
              Calificación <span className="font-semibold text-gray-900">3.9/5</span> basada en opiniones reales de clientes
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}