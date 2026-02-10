'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Phone, ChevronRight } from 'lucide-react'

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden bg-neutral-900">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-hero-1770753058602.png"
          alt="Propiedades en Buenos Aires"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-neutral-900/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 py-32 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          {/* Eyebrow */}
          <div
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-8 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            <div className="w-2 h-2 rounded-full bg-accent-500" />
            <span className="text-sm font-light text-white">Más de 13 años de experiencia</span>
          </div>

          {/* Headline */}
          <h1
            className={`text-4xl sm:text-5xl lg:text-6xl font-light text-white mb-8 leading-tight transition-all duration-700 delay-100 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            <span className="font-semibold">Dengra Antonio:</span> Tu socio inmobiliario de confianza en{' '}
            <span className="text-primary-400">Buenos Aires</span>
          </h1>

          {/* Subheadline */}
          <p
            className={`text-lg sm:text-xl text-white/90 font-light mb-12 leading-relaxed transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            Servicios profesionales de compra, venta y alquiler de propiedades. Te acompañamos en cada paso con
            experiencia, transparencia y conocimiento profundo del mercado local.
          </p>

          {/* CTAs */}
          <div
            className={`flex flex-col sm:flex-row gap-4 transition-all duration-700 delay-300 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            <Link
              href="tel:+541146042563"
              className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-accent-500 text-white font-medium rounded-lg hover:bg-accent-600 transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
            >
              <Phone className="w-5 h-5" />
              <span>Llamar ahora: +54 11 4604-2563</span>
            </Link>

            <Link
              href="#features"
              className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-light rounded-lg border border-white/20 hover:bg-white/20 transition-all duration-300"
            >
              <span>Conocé más</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
          </div>

          {/* Trust Indicators */}
          <div
            className={`flex flex-wrap items-center gap-8 mt-16 pt-8 border-t border-white/10 transition-all duration-700 delay-500 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            <div>
              <div className="text-3xl font-semibold text-white mb-1">13+</div>
              <div className="text-sm font-light text-white/70">Años de experiencia</div>
            </div>
            <div className="w-px h-12 bg-white/10" />
            <div>
              <div className="text-3xl font-semibold text-white mb-1">500+</div>
              <div className="text-sm font-light text-white/70">Operaciones exitosas</div>
            </div>
            <div className="w-px h-12 bg-white/10" />
            <div>
              <div className="text-3xl font-semibold text-white mb-1">100%</div>
              <div className="text-sm font-light text-white/70">Clientes satisfechos</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <div className="flex flex-col items-center gap-2 animate-bounce">
          <span className="text-xs font-light text-white/70 uppercase tracking-wider">Descubrí más</span>
          <ChevronRight className="w-4 h-4 text-white/70 rotate-90" />
        </div>
      </div>
    </section>
  )
}