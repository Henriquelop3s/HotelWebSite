'use client'

import { motion } from 'framer-motion'
import { MessageCircle, Phone, Mail } from 'lucide-react'

const Contact = () => {
  const whatsappNumber = '351912345678'
  const whatsappMessage = 'Olá! Gostaria de fazer uma reserva no Hotel Elegance em Portugal.'

  const contactMethods = [
    {
      icon: <MessageCircle className="w-12 h-12" />,
      title: 'WhatsApp',
      description: 'Fale connosco agora mesmo',
      action: 'Iniciar Conversa',
      link: `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`,
      color: 'bg-green-600 hover:bg-green-700'
    },
    {
      icon: <Phone className="w-12 h-12" />,
      title: 'Telefone',
      description: 'Ligue-nos',
      action: '+351 912 345 678',
      link: 'tel:+351912345678',
      color: 'bg-primary-600 hover:bg-primary-700'
    },
    {
      icon: <Mail className="w-12 h-12" />,
      title: 'E-mail',
      description: 'Envie a sua mensagem',
      action: 'contato@hotelelegance.pt',
      link: 'mailto:contato@hotelelegance.pt',
      color: 'bg-neutral-700 hover:bg-neutral-800'
    }
  ]

  return (
    <section id="contact" className="section-padding bg-white">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-primary-600 font-medium mb-3 tracking-wider">CONTACTO</p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-neutral-900 mb-4">
            Reserve a Sua Estadia
          </h2>
            <p className="text-neutral-600 text-lg max-w-2xl mx-auto">
              Entre em contacto connosco e garanta já a sua reserva em Lisboa. A nossa equipa está pronta
              para atendê-lo e tornar a sua experiência inesquecível em Portugal.
            </p>
        </div>

        {/* Contact Methods */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {contactMethods.map((method, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="inline-flex items-center justify-center w-24 h-24 bg-neutral-100 text-primary-600 rounded-full mb-6">
                {method.icon}
              </div>
              <h3 className="font-semibold text-neutral-900 text-xl mb-2">
                {method.title}
              </h3>
              <p className="text-neutral-600 mb-4">
                {method.description}
              </p>
              <a
                href={method.link}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-block ${method.color} text-white px-6 py-3 rounded-lg font-medium transition-colors`}
              >
                {method.action}
              </a>
            </motion.div>
          ))}
        </div>

        {/* CTA Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative bg-primary-600 rounded-2xl overflow-hidden"
        >
          <div className="absolute inset-0 bg-black/10" />
          <div className="relative px-8 py-16 md:py-20 text-center">
            <h3 className="font-serif text-3xl md:text-4xl font-bold text-white mb-4">
              Pronto para uma experiência inesquecível?
            </h3>
            <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
              Faça a sua reserva agora e aproveite o melhor da hospitalidade portuguesa com conforto e elegância
              no coração de Lisboa.
            </p>
            <a
              href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white text-primary-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-neutral-100 transition-all hover:scale-105 shadow-xl"
            >
              <MessageCircle size={24} />
              Reservar Via WhatsApp
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Contact


