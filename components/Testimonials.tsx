'use client'

import Image from 'next/image'
import { Star } from 'lucide-react'

export default function Testimonials() {
  const testimonials = [
    {
      quote: "Dengra hizo que la venta de mi departamento fuera un proceso totalmente transparente y sin complicaciones. Su conocimiento del mercado porteño es excepcional y siempre estuvo disponible para responder mis dudas. Recomiendo sus servicios sin dudarlo.",
      name: "María Fernández",
      role: "Propietaria en Palermo",
      image: "/images/testimonial-testimonios-0-1770753044644.jpg",
      rating: 5
    },
    {
      quote: "Después de buscar durante meses, Dengra encontró exactamente lo que necesitaba para mi familia. Su paciencia y dedicación fueron fundamentales. No solo nos ayudó a encontrar la propiedad ideal, sino que nos guió en cada paso del proceso legal.",
      name: "Carlos Rodríguez",
      role: "Comprador en Belgrano",
      image: "/images/testimonial-testimonios-0-1770753045738.jpg",
      rating: 5
    },
    {
      quote: "Profesional, honesto y muy eficiente. Dengra me ayudó a alquilar mi propiedad en tiempo récord y con inquilinos de excelente perfil. Su experiencia en el mercado se nota en cada detalle. Definitivamente volveré a trabajar con él.",
      name: "Lucía González",
      role: "Inversora en Recoleta",
      image: "/images/testimonial-testimonios-0-1770753046661.jpg",
      rating: 5
    }
  ]

  return (
    <section id="testimonials" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center mb-20">
          <h2 className="text-4xl font-light text-gray-900 mb-4">
            Lo que dicen nuestros clientes
          </h2>
          <p className="text-lg text-gray-600 font-light">
            La confianza de nuestros clientes es nuestro mayor logro
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-lg p-8 transition-all duration-300 hover:shadow-md"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-primary-500 text-primary-500"
                  />
                ))}
              </div>

              <blockquote className="text-gray-700 font-light leading-relaxed mb-8">
                "{testimonial.quote}"
              </blockquote>

              <div className="flex items-center gap-4 pt-6 border-t border-gray-200">
                <div className="relative w-12 h-12 rounded-full overflow-hidden bg-gray-200">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                    fill
                    className="object-cover"
                    sizes="48px"
                  />
                </div>
                <div>
                  <div className="font-semibold text-gray-900">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-gray-600 font-light">
                    {testimonial.role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}