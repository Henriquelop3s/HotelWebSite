'use client'

import Image from 'next/image'
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const quickLinks = [
    { name: 'Início', href: '#home' },
    { name: 'Sobre', href: '#about' },
    { name: 'Quartos', href: '#rooms' },
    { name: 'Comodidades', href: '#amenities' },
  ]

  const services = [
    { name: 'Galeria', href: '#gallery' },
    { name: 'Localização', href: '#location' },
    { name: 'Contacto', href: '#contact' },
    { name: 'Reservas', href: `https://wa.me/351912345678` },
  ]

  return (
    <footer className="bg-neutral-900 text-white">
      <div className="container-custom section-padding">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* About */}
          <div>
            <h3 className="font-serif text-2xl font-bold mb-4">Hotel Elegance</h3>
            <p className="text-neutral-400 mb-6 leading-relaxed">
              Proporcionando experiências inesquecíveis com o mais alto padrão de hospitalidade portuguesa
              e conforto no coração de Lisboa.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-neutral-800 hover:bg-primary-600 rounded-full flex items-center justify-center transition-colors">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 bg-neutral-800 hover:bg-primary-600 rounded-full flex items-center justify-center transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 bg-neutral-800 hover:bg-primary-600 rounded-full flex items-center justify-center transition-colors">
                <Twitter size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Links Rápidos</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-neutral-400 hover:text-primary-400 transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Serviços</h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service.name}>
                  <a href={service.href} className="text-neutral-400 hover:text-primary-400 transition-colors">
                    {service.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Contacto</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-neutral-400">
                <MapPin size={18} className="mt-1 flex-shrink-0" />
                <span className="text-sm">Rua Augusta, 123 - Chiado, Lisboa, 1200-000</span>
              </li>
              <li className="flex items-center gap-3 text-neutral-400">
                <Phone size={18} className="flex-shrink-0" />
                <span className="text-sm">+351 912 345 678</span>
              </li>
              <li className="flex items-center gap-3 text-neutral-400">
                <Mail size={18} className="flex-shrink-0" />
                <span className="text-sm">contato@hotelelegance.pt</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-neutral-800">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-neutral-400 text-sm">
              &copy; {currentYear} Hotel Elegance. Todos os direitos reservados.
            </p>
            <div className="flex items-center gap-2 text-neutral-400 text-sm">
              <span>Created by</span>
              <Image
                src="/logo.png"
                alt="Logo"
                width={160}
                height={160}
                className="opacity-70 hover:opacity-100 transition-opacity"
              />
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer


