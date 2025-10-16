'use client'

import { motion } from 'framer-motion'
import { MapPin, Clock, Mail, Phone } from 'lucide-react'

const Location = () => {
  const info = [
    {
      icon: <MapPin className="w-6 h-6" />,
      title: 'Endereço',
      content: 'Rua Augusta, 123 - Chiado, Lisboa, 1200-000'
    },
    {
      icon: <Phone className="w-6 h-6" />,
      title: 'Telefone',
      content: '+351 912 345 678'
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: 'E-mail',
      content: 'contato@hotelelegance.pt'
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: 'Check-in / Check-out',
      content: '14:00 / 12:00'
    }
  ]

  return (
    <section id="location" className="section-padding bg-neutral-50">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-primary-600 font-medium mb-3 tracking-wider">LOCALIZAÇÃO</p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-neutral-900 mb-4">
            Como Chegar
          </h2>
          <p className="text-neutral-600 text-lg max-w-2xl mx-auto">
            Localização privilegiada no coração de Lisboa, com fácil acesso aos principais pontos turísticos
            e atrações históricas de Portugal.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Info Cards */}
          <div className="grid sm:grid-cols-2 gap-6">
            {info.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white p-6 rounded-lg shadow-md"
              >
                <div className="text-primary-600 mb-3">
                  {item.icon}
                </div>
                <h3 className="font-semibold text-neutral-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-neutral-600 text-sm">
                  {item.content}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="h-[400px] rounded-lg overflow-hidden shadow-lg"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3112.5!2d-9.142685!3d38.7223!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd19338a1855b4cf%3A0x8c2e59a6a5e5e5e5!2sR.%20Augusta%2C%20Lisboa%2C%20Portugal!5e0!3m2!1spt!2spt!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Location


