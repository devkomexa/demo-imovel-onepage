import React from 'react'
import { motion } from 'framer-motion'

const Arquitetura = () => {
  return (
    <section id="arquitetura" className="relative bg-stone-950 py-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end mb-24">
          <div className="lg:col-span-7">
            <motion.h2 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="font-serif text-6xl md:text-8xl lg:text-9xl mb-12 leading-[0.9]"
            >
              Residência <br />
              <span className="italic">Cobogó</span>
            </motion.h2>
            <div className="max-w-xl">
              <p className="text-stone-400 font-sans text-lg leading-relaxed mb-8">
                Um manifesto de concreto e luz. Esta obra-prima brutalista no Alto de Pinheiros 
                redefine a luxuosa simplicidade, integrando materiais brutos com a suavidade 
                da natureza tropical que a cerca.
              </p>
              <div className="h-px w-24 bg-gold-600 mb-8" />
              <p className="text-stone-500 text-sm font-sans italic">
                Projeto assinado • Arquitetura Contemporânea • Curadoria Vivila
              </p>
            </div>
          </div>
          
          <div className="lg:col-span-5 h-[600px] overflow-hidden rounded-sm relative group">
            <img 
              src="/brutalist_architecture_detail.png" 
              alt="Architecture Detail" 
              className="w-full h-full object-cover scale-110 group-hover:scale-100 transition-transform duration-[2s]"
            />
            <div className="absolute inset-0 bg-stone-950/20 group-hover:bg-transparent transition-colors duration-700" />
          </div>
        </div>

        {/* Asymmetric Detail Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {[
            { title: 'Concreto', sub: 'Matéria Prima', img: '/surface_concrete.png', desc: 'Textura bruta e atemporal.' },
            { title: 'Freijó', sub: 'Madeira Nobre', img: '/surface_wood.png', desc: 'Calor e sofisticação natural.' },
            { title: 'Granito', sub: 'Pedra Escovada', img: '/surface_stone.png', desc: 'Força em tons profundos.' },
            { title: 'Luz', sub: 'Transparência', img: '/surface_glass.png', desc: 'A leveza do vidro e reflexos.' },
          ].map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.8 }}
              className={`group relative h-80 rounded-sm overflow-hidden bg-stone-900 border border-stone-800 ${
                i % 2 === 0 ? 'md:mt-12' : ''
              }`}
            >
              <img 
                src={item.img} 
                alt={item.title} 
                className="w-full h-full object-cover opacity-50 group-hover:opacity-80 group-hover:scale-110 transition-all duration-700"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-stone-950 via-stone-950/60 to-transparent">
                <p className="text-stone-500 font-sans text-[10px] uppercase tracking-[0.2em] mb-1">{item.sub}</p>
                <p className="text-gold-500 font-serif text-2xl italic mb-2">{item.title}</p>
                <p className="text-stone-400 text-xs font-sans opacity-0 group-hover:opacity-100 transition-opacity duration-500 max-w-[150px]">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Private Spaces Gallery */}
        <div className="mt-48">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8"
          >
            <h3 className="font-serif text-5xl md:text-7xl">Espaços <span className="italic text-stone-500">Privativos</span></h3>
            <p className="text-stone-400 font-sans max-w-sm text-sm uppercase tracking-[0.2em] leading-relaxed">
              Curadoria de interiores que privilegia a luz natural e a conexão visual com o horizonte.
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="relative aspect-[4/5] overflow-hidden group"
            >
              <img 
                src="/interior_dining.png" 
                alt="Dining Room" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[3s]" 
              />
              <div className="absolute top-8 left-8">
                <p className="text-gold-500 font-serif text-3xl italic">Social Room</p>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="relative aspect-[4/5] mt-12 md:mt-24 overflow-hidden group"
            >
              <img 
                src="/interior_balcony.png" 
                alt="Balcony" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[3s]" 
              />
              <div className="absolute top-8 left-8">
                <p className="text-gold-500 font-serif text-3xl italic">Atmosphere Deck</p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Arquitetura
