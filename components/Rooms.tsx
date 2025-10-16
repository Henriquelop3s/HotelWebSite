'use client'

import { motion } from 'framer-motion'
import { Wifi, Tv, Coffee, Maximize } from 'lucide-react'

const Rooms = () => {
  const rooms = [
    {
      name: 'Suíte Deluxe',
      description: 'Elegância e conforto num espaço amplo e sofisticado',
      image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=2074',
      size: '35m²',
      features: ['Wi-Fi Premium', 'Smart TV 55"', 'Minibar', 'Varanda Privativa'],
      price: 'A partir de €120/noite'
    },
    {
      name: 'Suíte Executive',
      description: 'Perfeita para quem procura exclusividade e requinte',
      image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=2070',
      size: '45m²',
      features: ['Wi-Fi Premium', 'Smart TV 65"', 'Sala de Estar', 'Banheira de Hidromassagem'],
      price: 'A partir de €180/noite'
    },
    {
      name: 'Suíte Presidencial',
      description: 'O máximo em luxo e sofisticação para a sua estadia',
      image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=2070',
      size: '70m²',
      features: ['Wi-Fi Premium', 'Smart TV 75"', 'Sala Completa', 'Vista Panorâmica'],
      price: 'A partir de €280/noite'
    }
  ]

  const whatsappNumber = '351912345678'
  const whatsappMessage = 'Olá! Gostaria de saber mais sobre as suítes disponíveis.'

  return (
    <section id="rooms" className="section-padding bg-white">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-primary-600 font-medium mb-3 tracking-wider">ACOMODAÇÕES</p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-neutral-900 mb-4">
            Nossos Quartos
          </h2>
          <p className="text-neutral-600 text-lg max-w-2xl mx-auto">
            Escolha a suíte perfeita para a sua estadia em Lisboa. Todos os quartos possuem design exclusivo
            e amenidades premium para o seu conforto no coração de Portugal.
          </p>
        </div>

        {/* Rooms Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {rooms.map((room, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300"
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={room.image}
                  alt={room.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
                  <p className="text-sm font-medium text-neutral-800 flex items-center gap-1">
                    <Maximize size={14} />
                    {room.size}
                  </p>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-serif text-2xl font-bold text-neutral-900 mb-2">
                  {room.name}
                </h3>
                <p className="text-neutral-600 mb-4">{room.description}</p>

                {/* Features */}
                <ul className="space-y-2 mb-6">
                  {room.features.map((feature, idx) => (
                    <li key={idx} className="text-sm text-neutral-600 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-primary-600 rounded-full" />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Price & CTA */}
                <div className="flex items-center justify-between pt-4 border-t border-neutral-200">
                  <p className="text-primary-600 font-semibold">{room.price}</p>
                  <a
                    href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-primary-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-primary-700 transition-colors"
                  >
                    Reservar
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Rooms


