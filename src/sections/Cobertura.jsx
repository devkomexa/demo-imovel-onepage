import React, { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const Cobertura = () => {
  const containerRef = useRef(null)
  
  // Use scroll progress for the entire section
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  })

  // Images to be used in the section
  const images = [
    {
      url: '/luxury_penthouse_skyline.png',
      title: 'Vista Panorâmica',
      desc: 'O skyline de São Paulo emoldurado por janelas de 6 metros de altura.'
    },
    {
      url: '/penthouse_living_room.png',
      title: 'Living Monumental',
      desc: 'Pé-direito duplo e acabamentos em pedra natural e madeira nobre.'
    },
    {
      url: '/penthouse_master_suite.png',
      title: 'Suíte Master',
      desc: 'Um refúgio de serenidade com vista para o pôr do sol.'
    },
    {
      url: '/penthouse_gourmet_area.png',
      title: 'Terraço Gourmet',
      desc: 'Piscina privativa com borda infinita e área de convivência externa.'
    }
  ]
  
  // Note: I will need to move these images from artifacts to public folder

  return (
    <section 
      id="cobertura" 
      ref={containerRef} 
      className="relative h-[400vh] bg-stone-950"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col md:flex-row">
        
        {/* Left Side: Content Reveal */}
        <div className="relative z-20 w-full md:w-1/2 h-1/2 md:h-full flex items-center justify-center p-8 md:p-24 bg-stone-950/40 backdrop-blur-sm md:bg-transparent">
          <div className="max-w-md w-full">
            <motion.span 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="text-gold-500 font-sans text-xs tracking-[0.3em] uppercase mb-4 block"
            >
              A Cobertura Duplex
            </motion.span>
            
            <div className="relative h-40 md:h-64">
              {images.map((img, index) => {
                const start = index / images.length
                const end = (index + 1) / images.length
                
                // Content Opacity/Y transition
                const opacity = useTransform(scrollYProgress, 
                  [start, start + 0.1, end - 0.1, end], 
                  [0, 1, 1, 0]
                )
                const y = useTransform(scrollYProgress, 
                  [start, start + 0.1, end - 0.1, end], 
                  [20, 0, 0, -20]
                )

                return (
                  <motion.div
                    key={index}
                    style={{ opacity, y }}
                    className="absolute inset-0 flex flex-col justify-center"
                  >
                    <h2 className="text-4xl md:text-6xl font-serif text-stone-100 mb-6 leading-tight">
                      {img.title}
                    </h2>
                    <p className="text-stone-400 font-sans text-lg leading-relaxed">
                      {img.desc}
                    </p>
                  </motion.div>
                )
              })}
            </div>

            {/* Progress Indicator */}
            <div className="mt-12 flex gap-4">
              {images.map((_, index) => {
                const start = index / images.length
                const end = (index + 1) / images.length
                const width = useTransform(scrollYProgress, [start, end], ["0%", "100%"])
                const opacity = useTransform(scrollYProgress, [start - 0.1, start, end, end + 0.1], [0.3, 1, 1, 0.3])
                
                return (
                  <div key={index} className="h-0.5 w-12 bg-stone-800 relative overflow-hidden">
                    <motion.div 
                      style={{ width, opacity }}
                      className="absolute inset-0 bg-gold-500"
                    />
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Right Side: Image Transitions */}
        <div className="relative w-full md:w-1/2 h-1/2 md:h-full bg-stone-900 overflow-hidden">
          {images.map((img, index) => {
            const start = index / images.length
            const end = (index + 1) / images.length
            
            // Image scroll effect: subtle zoom and lift
            const scale = useTransform(scrollYProgress, [start, end], [1.1, 1])
            const clipPath = useTransform(
              scrollYProgress,
              [start - 0.1, start, end, end + 0.1],
              [
                "inset(100% 0% 0% 0%)", 
                "inset(0% 0% 0% 0%)", 
                "inset(0% 0% 0% 0%)", 
                "inset(0% 0% 100% 0%)"
              ]
            )
            const zIndex = images.length - index

            return (
              <motion.div
                key={index}
                style={{ clipPath, zIndex }}
                className="absolute inset-0 pointer-events-none"
              >
                <motion.div
                  style={{ scale }}
                  className="w-full h-full"
                >
                  <img 
                    src={img.url} 
                    alt={img.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-stone-950 via-transparent to-transparent opacity-60 md:opacity-40" />
                </motion.div>
              </motion.div>
            )
          })}
        </div>

      </div>
    </section>
  )
}

export default Cobertura
