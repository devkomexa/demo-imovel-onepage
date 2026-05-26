import React from 'react'
import { Instagram, Facebook, Linkedin, MapPin, Phone, Mail } from 'lucide-react'

const Footer = () => {
  return (
    <footer id="sobre" className="bg-stone-950 pt-32 pb-12 border-t border-stone-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-24">
          <div className="lg:col-span-2">
            <h3 className="font-serif text-4xl mb-6 tracking-widest uppercase text-gold-500">Vivila</h3>
            <p className="text-stone-400 font-sans text-sm max-w-sm leading-loose">
              Curadoria de imóveis extraordinários para clientes que buscam o inusitado.
              Não vendemos apenas propriedades; entregamos legados arquitetônicos.
            </p>
          </div>

          <div>
            <h4 className="font-sans text-[10px] uppercase tracking-[0.3em] text-stone-500 mb-8 border-b border-stone-900 pb-2">Contatos</h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-stone-300 text-sm hover:text-gold-500 transition-colors">
                <MapPin size={16} className="text-gold-600" />
                Itaim Bibi, São Paulo
              </li>
              <li>
                <a href="https://wa.me/5511932184012" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-stone-300 text-sm hover:text-gold-500 transition-colors">
                  <Phone size={16} className="text-gold-600" />
                  (11) 93218-4012
                </a>
              </li>
              <li>
                <a href="mailto:contato@komexa.com.br" className="flex items-center gap-3 text-stone-300 text-sm hover:text-gold-500 transition-colors">
                  <Mail size={16} className="text-gold-600" />
                  contato@komexa.com.br
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-sans text-[10px] uppercase tracking-[0.3em] text-stone-500 mb-8 border-b border-stone-900 pb-2">Siga-nos</h4>
            <div className="flex gap-6">
              <Instagram className="text-stone-400 hover:text-gold-500 cursor-pointer transition-all" size={24} />
              <Facebook className="text-stone-400 hover:text-gold-500 cursor-pointer transition-all" size={24} />
              <Linkedin className="text-stone-400 hover:text-gold-500 cursor-pointer transition-all" size={24} />
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-stone-900 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-stone-600 text-[10px] uppercase tracking-widest">
            © 2026 Vivila Curadoria Imobiliária. Todos os direitos reservados.
          </p>
          <a href="https://komexa.com.br" target="_blank" rel="noopener noreferrer" className="text-stone-700 text-[10px] uppercase tracking-widest hover:text-gold-800 transition-colors">
            Desenvolvido por Komexa
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
