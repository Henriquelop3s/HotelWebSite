'use client'

import { motion } from 'framer-motion'
import { Award, Heart, Star } from 'lucide-react'

const About = () => {
  const features = [
    {
      icon: <Star className="w-8 h-8" />,
      title: 'Excelência',
      description: 'Serviço de primeira classe com atenção aos mínimos detalhes'
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: 'Conforto',
      description: 'Ambientes cuidadosamente projectados para o seu bem-estar'
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: 'Qualidade',
      description: 'Padrão internacional reconhecido por viajantes de todo o mundo'
    }
  ]

  return (
    <section id="about" className="section-padding bg-neutral-50">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative h-[400px] lg:h-[600px] rounded-lg overflow-hidden shadow-xl"
          >
            <img
              src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=2070"
              alt="Hotel Lobby"
              className="w-full h-full object-cover"
            />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-primary-600 font-medium mb-3 tracking-wider">SOBRE NÓS</p>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-neutral-900 mb-6">
              Uma Experiência Única em Hospedagem
            </h2>
          <p className="text-neutral-600 text-lg leading-relaxed mb-6">
            No Hotel Elegance, cada detalhe foi pensado para proporcionar uma experiência memorável.
            O nosso compromisso é oferecer o mais alto padrão de hospitalidade, combinando elegância
            atemporal com comodidades modernas no coração de Lisboa.
          </p>
          <p className="text-neutral-600 text-lg leading-relaxed mb-10">
            Localizado no histórico bairro do Chiado, o nosso hotel é o refúgio perfeito para viajantes
            que procuram conforto, sofisticação e um atendimento excepcional em Portugal.
          </p>

            {/* Features Grid */}
            <div className="grid sm:grid-cols-3 gap-6">
              {features.map((feature, index) => (
                <div key={index} className="text-center sm:text-left">
                  <div className="text-primary-600 mb-3 flex justify-center sm:justify-start">
                    {feature.icon}
                  </div>
                  <h3 className="font-semibold text-neutral-900 mb-2">{feature.title}</h3>
                  <p className="text-sm text-neutral-600">{feature.description}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About


