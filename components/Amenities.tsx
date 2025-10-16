'use client'

import { motion } from 'framer-motion'
import { Wifi, Coffee, Dumbbell, Utensils, Car, Waves, Sparkles, Wind } from 'lucide-react'

const Amenities = () => {
  const amenities = [
    {
      icon: <Wifi className="w-8 h-8" />,
      title: 'Wi-Fi Premium',
      description: 'Internet de alta velocidade em todas as áreas'
    },
    {
      icon: <Utensils className="w-8 h-8" />,
      title: 'Restaurante Gourmet',
      description: 'Gastronomia internacional de primeira classe'
    },
    {
      icon: <Waves className="w-8 h-8" />,
      title: 'Piscina Aquecida',
      description: 'Piscina climatizada com deck e bar molhado'
    },
    {
      icon: <Dumbbell className="w-8 h-8" />,
      title: 'Academia 24h',
      description: 'Equipamentos modernos disponíveis a qualquer hora'
    },
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: 'Spa & Wellness',
      description: 'Tratamentos exclusivos para o seu bem-estar'
    },
    {
      icon: <Coffee className="w-8 h-8" />,
      title: 'Pequeno-almoço',
      description: 'Buffet completo com opções variadas'
    },
    {
      icon: <Car className="w-8 h-8" />,
      title: 'Parque de Estacionamento',
      description: 'Serviço de estacionamento e garagem privativa'
    },
    {
      icon: <Wind className="w-8 h-8" />,
      title: 'Ar-Condicionado',
      description: 'Climatização individual em todos os quartos'
    }
  ]

  return (
    <section id="amenities" className="section-padding bg-neutral-50">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-primary-600 font-medium mb-3 tracking-wider">COMODIDADES</p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-neutral-900 mb-4">
            Serviços & Facilidades
          </h2>
          <p className="text-neutral-600 text-lg max-w-2xl mx-auto">
            Desfrute de uma ampla gama de serviços e comodidades pensados para tornar
            a sua estadia ainda mais especial.
          </p>
        </div>

        {/* Amenities Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {amenities.map((amenity, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="text-center group"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 text-primary-600 rounded-full mb-4 group-hover:bg-primary-600 group-hover:text-white transition-colors duration-300">
                {amenity.icon}
              </div>
              <h3 className="font-semibold text-neutral-900 text-lg mb-2">
                {amenity.title}
              </h3>
              <p className="text-neutral-600 text-sm">
                {amenity.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Amenities


