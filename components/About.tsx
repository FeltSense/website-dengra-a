'use client';

import Image from 'next/image';
import { Award, Users, Home, TrendingUp } from 'lucide-react';

export default function About() {
  const stats = [
    { icon: Award, value: '13+', label: 'Años de experiencia' },
    { icon: Users, value: '500+', label: 'Clientes satisfechos' },
    { icon: Home, value: '1000+', label: 'Propiedades gestionadas' },
    { icon: TrendingUp, value: '95%', label: 'Índice de satisfacción' },
  ];

  const values = [
    {
      title: 'Experiencia',
      description: 'Más de una década navegando el mercado inmobiliario porteño con resultados comprobados.',
    },
    {
      title: 'Confianza',
      description: 'Transparencia absoluta en cada operación, construyendo relaciones a largo plazo con nuestros clientes.',
    },
    {
      title: 'Compromiso',
      description: 'Acompañamiento personalizado en cada etapa, desde la primera consulta hasta la firma.',
    },
  ];

  return (
    <section id="about" className="relative py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-20">
          <h2 className="text-5xl font-light text-gray-900 mb-6">
            Tu socio inmobiliario de confianza en Buenos Aires
          </h2>
          <p className="text-xl text-gray-600 font-light leading-relaxed">
            Desde 2011, ayudamos a familias y empresarios a encontrar la propiedad perfecta en la Ciudad de Buenos Aires
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 mb-32">
          {/* Image */}
          <div className="relative h-[500px] lg:h-[600px] rounded-sm overflow-hidden shadow-sm">
            <Image
              src="/images/nosotros-background-1770753072023.png"
              alt="Dengra Antonio - Equipo inmobiliario profesional"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>

          {/* Text Content */}
          <div className="flex flex-col justify-center">
            <div className="space-y-6 text-gray-700 font-light leading-relaxed">
              <p className="text-lg">
                Dengra Antonio nació de una pasión por el mercado inmobiliario y un profundo conocimiento del tejido urbano porteño. Desde nuestros inicios, nos propusimos cambiar la forma en que las personas viven la experiencia de comprar, vender o alquilar una propiedad.
              </p>
              <p className="text-lg">
                Con más de 13 años en el sector, hemos construido una reputación basada en la honestidad, el profesionalismo y el compromiso genuino con cada cliente. No somos solo intermediarios: somos asesores que entienden que detrás de cada operación hay sueños, proyectos de vida y decisiones importantes.
              </p>
              <p className="text-lg">
                Nuestro equipo combina experiencia de mercado con conocimiento legal y financiero, garantizando operaciones seguras y transparentes. Nos especializamos en los barrios más demandados de Buenos Aires, con un profundo entendimiento de las particularidades de cada zona.
              </p>
              <p className="text-lg">
                Ya sea que estés buscando tu primera casa, invirtiendo en propiedades o necesitando alquilar un espacio, en Dengra Antonio encontrarás un socio confiable que trabajará incansablemente para alcanzar tus objetivos.
              </p>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-32 py-16 border-y border-gray-200">
          {stats.map((stat, index) => (
            <div key={index} className="text-center group">
              <div className="flex justify-center mb-4">
                <stat.icon className="w-8 h-8 text-primary-500 transition-transform group-hover:scale-110" />
              </div>
              <div className="text-4xl font-light text-gray-900 mb-2">{stat.value}</div>
              <div className="text-sm text-gray-600 font-light">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Values */}
        <div className="max-w-5xl mx-auto">
          <h3 className="text-3xl font-light text-gray-900 mb-16 text-center">
            Nuestros valores
          </h3>
          <div className="grid md:grid-cols-3 gap-12">
            {values.map((value, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-1 bg-primary-500 mx-auto mb-6"></div>
                <h4 className="text-xl font-normal text-gray-900 mb-4">{value.title}</h4>
                <p className="text-gray-600 font-light leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}