import React, { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const Attributes = () => {
  const targetRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: targetRef,
  })

  // Horizontal movement: reduced to -65% to avoid empty space at the end
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-65%"])
  
  // Fade out title earlier to avoid overlap
  const titleOpacity = useTransform(scrollYProgress, [0.6, 0.8], [1, 0])

  const attributes = [
    {
      title: "Privacidade Absoluta",
      description: "Acesso via elevadores biométricos e blindagem completa da área social.",
      icon: "01"
    },
    {
      title: "Vista 360º de SP",
      description: "O skyline mais desejado do Brasil, do pôr do sol à vida noturna vibrante.",
      icon: "02"
    },
    {
      title: "Automação Total",
      description: "Controle de iluminação, clima e som via inteligência artificial integrada.",
      icon: "03"
    },
    {
      title: "Segurança Nível VIP",
      description: "Escolta e equipe de concierge dedicada 24h com monitoramento militar.",
      icon: "04"
    },
    {
      title: "Wellness Privado",
      description: "Spa, academia Technogym e piscina aquecida dentro da sua residência.",
      icon: "05"
    }
  ]

  return (
    <section ref={targetRef} className="relative h-[400vh] bg-stone-950">
      <div className="sticky top-0 h-screen flex items-center overflow-hidden">
        {/* Fixed Background Text */}
        <div className="absolute left-10 md:left-20 top-1/2 -translate-y-1/2 z-0 opacity-10 select-none">
          <h2 className="font-serif text-[15rem] md:text-[25rem] text-stone-100 italic leading-none">
            Attributes
          </h2>
        </div>

        {/* Static Title (Left side) */}
        <motion.div 
          style={{ opacity: titleOpacity }}
          className="absolute left-6 md:left-24 top-24 md:top-1/2 md:-translate-y-1/2 z-20 max-w-xs"
        >
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-gold-500 font-sans tracking-[0.3em] uppercase mb-4 block text-xs"
          >
            Viver Além
          </motion.span>
          <h2 className="font-serif text-4xl md:text-6xl text-stone-100 leading-tight">
            Atributos de <br />
            <span className="italic">Elite</span>
          </h2>
        </motion.div>

        {/* Horizontal Track */}
        <motion.div style={{ x }} className="flex gap-12 pl-[10vw] md:pl-[40vw] pr-[10vw] items-center">
          {attributes.map((attr, i) => (
            <div 
              key={i} 
              className="group relative flex-shrink-0 w-[80vw] md:w-[450px] h-[500px] bg-stone-900/40 backdrop-blur-md border border-stone-800/50 p-12 rounded-sm flex flex-col justify-between hover:border-gold-800/50 transition-colors duration-500"
            >
              <div className="flex justify-between items-start">
                <span className="font-serif text-5xl italic text-gold-900/30 group-hover:text-gold-500/40 transition-colors">
                  {attr.icon}
                </span>
                <div className="w-8 h-px bg-gold-600 mt-6" />
              </div>
              <div>
                <h3 className="font-serif text-3xl md:text-4xl text-stone-100 mb-6 group-hover:text-gold-400 transition-colors">
                  {attr.title}
                </h3>
                <p className="text-stone-400 font-sans text-sm md:text-base leading-relaxed">
                  {attr.description}
                </p>
              </div>
              
              {/* Decorative Glow */}
              <div className="absolute -bottom-2 -right-2 w-24 h-24 bg-gold-900/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          ))}

          {/* Final Video Card */}
          <div className="flex-shrink-0 w-[90vw] md:w-[800px] h-[500px] relative rounded-sm overflow-hidden border border-stone-800">
            <video 
              autoPlay 
              loop 
              muted 
              playsInline
              className="absolute inset-0 w-full h-full object-cover grayscale-[0.2]"
            >
              <source src="/Flow_delpmaspu_.mp4" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-stone-950/40 flex items-center justify-center">
              <div className="text-center p-8">
                <p className="text-gold-500 font-sans tracking-[0.2em] uppercase text-xs mb-4">The Experience</p>
                <h3 className="font-serif text-4xl md:text-5xl text-stone-100 italic">Redefinindo o Morar</h3>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
      
      {/* Scroll Progress Indicator */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 w-32 h-1 bg-stone-900">
        <motion.div 
          style={{ scaleX: scrollYProgress }} 
          className="h-full bg-gold-600 origin-left"
        />
      </div>
    </section>
  )
}

export default Attributes
