'use client'

import { motion } from 'framer-motion'

const Gallery = () => {
  const images = [
    {
      url: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=2080',
      alt: 'Hotel Exterior',
      span: 'col-span-2 row-span-2'
    },
    {
      url: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?q=80&w=2074',
      alt: 'Lobby',
      span: 'col-span-1 row-span-1'
    },
    {
      url: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?q=80&w=2070',
      alt: 'Pool',
      span: 'col-span-1 row-span-1'
    },
    {
      url: 'https://images.unsplash.com/photo-1596701062351-8c2c14d1fdd0?q=80&w=2070',
      alt: 'Restaurant',
      span: 'col-span-1 row-span-1'
    },
    {
      url: 'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?q=80&w=2070',
      alt: 'Spa',
      span: 'col-span-1 row-span-1'
    },
  ]

  return (
    <section id="gallery" className="section-padding bg-white">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-primary-600 font-medium mb-3 tracking-wider">GALERIA</p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-neutral-900 mb-4">
            Explore Nossos Espaços
          </h2>
          <p className="text-neutral-600 text-lg max-w-2xl mx-auto">
            Conheça cada detalhe que faz do Hotel Elegance um lugar extraordinário.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-[200px]">
          {images.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`${image.span} relative overflow-hidden rounded-lg group cursor-pointer`}
            >
              <img
                src={image.url}
                alt={image.alt}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <p className="text-white font-medium text-lg">{image.alt}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Gallery


