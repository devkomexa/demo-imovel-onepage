import React from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const Hero = () => {
  const { scrollY } = useScroll()
  const y1 = useTransform(scrollY, [0, 500], [0, 200])
  const opacity = useTransform(scrollY, [0, 300], [1, 0])
  const textScale = useTransform(scrollY, [0, 300], [1, 1.2])

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Cinematic Background */}
      <motion.div 
        style={{ y: y1 }}
        className="absolute inset-0 z-0"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-stone-950/40 via-transparent to-stone-950 z-10" />
        <img 
          src="/luxury_penthouse_skyline.png" 
          alt="Luxury Skyline" 
          className="w-full h-full object-cover scale-110"
        />
      </motion.div>

      {/* Content */}
      <div className="relative z-20 text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          style={{ scale: textScale, opacity }}
        >
          <h2 className="text-gold-400 font-sans tracking-[0.3em] uppercase mb-4 text-sm font-semibold">
            Bem-vindo à Vivila
          </h2>
          <h1 className="font-serif text-6xl md:text-8xl lg:text-9xl text-stone-100 leading-tight mb-8">
            O Topo de <br />
            <span className="italic">São Paulo</span>
          </h1>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: 100 }}
            transition={{ delay: 1, duration: 1.5 }}
            className="h-px bg-gold-500 mx-auto"
          />
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-stone-500 font-sans text-[10px] tracking-[0.2em] uppercase">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-gold-500 to-transparent" />
      </motion.div>
    </section>
  )
}

export default Hero
