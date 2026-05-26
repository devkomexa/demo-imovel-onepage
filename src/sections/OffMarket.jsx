import React, { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Lock, ArrowRight, Shield, Eye, TrendingUp, Users } from 'lucide-react'

const OffMarket = () => {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  })

  // Heading animations
  const headingOpacity = useTransform(scrollYProgress, [0, 0.1, 0.8, 0.95], [0, 1, 1, 0])
  const headingScale = useTransform(scrollYProgress, [0, 0.1], [0.8, 1])

  // Benefit cards transitions
  // We have 4 benefits + 1 final form section. Total 5 "phases"
  const cardOpacity1 = useTransform(scrollYProgress, [0.1, 0.2, 0.3], [0, 1, 0])
  const cardX1 = useTransform(scrollYProgress, [0.1, 0.2, 0.3], [100, 0, -100])

  const cardOpacity2 = useTransform(scrollYProgress, [0.3, 0.4, 0.5], [0, 1, 0])
  const cardX2 = useTransform(scrollYProgress, [0.3, 0.4, 0.5], [100, 0, -100])

  const cardOpacity3 = useTransform(scrollYProgress, [0.5, 0.6, 0.7], [0, 1, 0])
  const cardX3 = useTransform(scrollYProgress, [0.5, 0.6, 0.7], [100, 0, -100])

  const cardOpacity4 = useTransform(scrollYProgress, [0.7, 0.8, 0.9], [0, 1, 0])
  const cardX4 = useTransform(scrollYProgress, [0.7, 0.8, 0.9], [100, 0, -100])

  // Form section transition
  const formOpacity = useTransform(scrollYProgress, [0.85, 0.95], [0, 1])
  const formY = useTransform(scrollYProgress, [0.85, 0.95], [100, 0])

  // Switcher Heading
  const switcherOpacity1 = useTransform(scrollYProgress, [0, 0.4, 0.45], [1, 1, 0])
  const switcherOpacity2 = useTransform(scrollYProgress, [0.45, 0.5, 0.9], [0, 1, 1])

  const benefits = [
    {
      title: "Dossier Privado",
      desc: "Acesso imediato a plantas baixas e especificações técnicas que nunca chegam ao mercado aberto.",
      icon: <Shield className="text-gold-500" size={40} />,
      progress: 25
    },
    {
      title: "Visibilidade Restrita",
      desc: "Imagens reais e Tours 3D exclusivos protegidos por criptografia para garantir sua privacidade.",
      icon: <Eye className="text-gold-500" size={40} />,
      progress: 50
    },
    {
      title: "Análise de VIP",
      desc: "Relatórios detalhados de histórico de valorização e potencial de rentabilidade futura.",
      icon: <TrendingUp className="text-gold-500" size={40} />,
      progress: 75
    },
    {
      title: "Curadoria Seleta",
      desc: "Unidades pré-selecionadas conforme seu perfil de investimento e estilo de vida.",
      icon: <Users className="text-gold-500" size={40} />,
      progress: 100
    }
  ]

  return (
    <section ref={containerRef} id="off-market" className="relative h-[600vh] bg-stone-950">
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
        
        {/* Background Abstract Layer */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <motion.div 
            style={{ 
              opacity: useTransform(scrollYProgress, [0, 0.1, 0.9, 1], [0.1, 0.3, 0.3, 0.1]),
              scale: useTransform(scrollYProgress, [0, 1], [1, 1.2])
            }}
            className="w-full h-full bg-gradient-to-br from-stone-900 via-stone-950 to-stone-900"
          />
        </div>

        {/* Global Heading Wrapper */}
        <motion.div 
          style={{ opacity: headingOpacity, scale: headingScale }}
          className="absolute top-24 inset-x-0 z-20 text-center px-6"
        >
          <p className="text-gold-600 font-sans tracking-[0.4em] uppercase text-[10px] mb-4">Acesso Exclusivo</p>
          <div className="relative h-16 flex items-center justify-center">
            <motion.h2 
              style={{ opacity: switcherOpacity1 }}
              className="absolute inset-0 flex items-center justify-center font-serif text-4xl md:text-5xl lg:text-6xl text-stone-100 text-center px-4"
            >
              Vantagens para <span className="italic">Investidores</span>
            </motion.h2>
            <motion.h2 
              style={{ opacity: switcherOpacity2 }}
              className="absolute inset-0 flex items-center justify-center font-serif text-4xl md:text-5xl lg:text-6xl text-stone-100 text-center px-4"
            >
              Vantagens para <span className="italic">Compradores VIP</span>
            </motion.h2>
          </div>
        </motion.div>

        {/* Dynamic Card Container */}
        <div className="relative w-full max-w-4xl h-[400px] flex items-center justify-center">
          
          {/* Benefit 1 */}
          <motion.div 
            style={{ opacity: cardOpacity1, x: cardX1 }}
            className="absolute p-8 md:p-16 rounded-sm bg-stone-900/60 backdrop-blur-2xl border border-stone-800 text-center max-w-xl"
          >
            <div className="mb-8 flex justify-center">{benefits[0].icon}</div>
            <h3 className="font-serif text-3xl md:text-4xl text-stone-100 mb-6">{benefits[0].title}</h3>
            <p className="text-stone-400 font-sans leading-relaxed">{benefits[0].desc}</p>
          </motion.div>

          {/* Benefit 2 */}
          <motion.div 
            style={{ opacity: cardOpacity2, x: cardX2 }}
            className="absolute p-8 md:p-16 rounded-sm bg-stone-900/60 backdrop-blur-2xl border border-stone-800 text-center max-w-xl"
          >
            <div className="mb-8 flex justify-center">{benefits[1].icon}</div>
            <h3 className="font-serif text-3xl md:text-4xl text-stone-100 mb-6">{benefits[1].title}</h3>
            <p className="text-stone-400 font-sans leading-relaxed">{benefits[1].desc}</p>
          </motion.div>

          {/* Benefit 3 */}
          <motion.div 
            style={{ opacity: cardOpacity3, x: cardX3 }}
            className="absolute p-8 md:p-16 rounded-sm bg-stone-900/60 backdrop-blur-2xl border border-stone-800 text-center max-w-xl"
          >
            <div className="mb-8 flex justify-center">{benefits[2].icon}</div>
            <h3 className="font-serif text-3xl md:text-4xl text-stone-100 mb-6">{benefits[2].title}</h3>
            <p className="text-stone-400 font-sans leading-relaxed">{benefits[2].desc}</p>
          </motion.div>

          {/* Benefit 4 */}
          <motion.div 
            style={{ opacity: cardOpacity4, x: cardX4 }}
            className="absolute p-8 md:p-16 rounded-sm bg-stone-900/60 backdrop-blur-2xl border border-stone-800 text-center max-w-xl"
          >
            <div className="mb-8 flex justify-center">{benefits[3].icon}</div>
            <h3 className="font-serif text-3xl md:text-4xl text-stone-100 mb-6">{benefits[3].title}</h3>
            <p className="text-stone-400 font-sans leading-relaxed">{benefits[3].desc}</p>
          </motion.div>

          {/* Final Form Section */}
          <motion.div 
            style={{ opacity: formOpacity, y: formY }}
            className="absolute w-full px-6 flex flex-col items-center"
          >
            <div className="w-full max-w-2xl text-center mb-12">
              <h2 className="font-serif text-5xl md:text-7xl lg:text-8xl text-stone-100 mb-8 leading-tight">
                Desbloqueie o <br />
                <span className="italic text-stone-500">Invisível</span>
              </h2>
              <p className="text-stone-400 font-sans text-lg mb-12 max-w-md mx-auto">
                Deixe seu contato para agendar uma reunião privada e acessar nosso portfólio restrito.
              </p>
            </div>

            <div className="w-full max-w-lg bg-stone-900/50 backdrop-blur-3xl p-8 border border-stone-800 rounded-sm">
              <div className="space-y-6">
                <div>
                  <label className="block text-stone-500 text-[10px] uppercase tracking-widest mb-2 font-sans">Seu Nome</label>
                  <input type="text" className="w-full bg-stone-950/50 border border-stone-800 focus:border-gold-600 outline-none p-4 text-stone-200 font-sans transition-colors" placeholder="Nome Completo" />
                </div>
                <div>
                  <label className="block text-stone-500 text-[10px] uppercase tracking-widest mb-2 font-sans">E-mail ou WhatsApp</label>
                  <input type="text" className="w-full bg-stone-950/50 border border-stone-800 focus:border-gold-600 outline-none p-4 text-stone-200 font-sans transition-colors" placeholder="+55 11 ..." />
                </div>
                <button className="w-full bg-gold-600 hover:bg-gold-500 text-stone-950 font-sans py-4 tracking-widest uppercase text-xs font-bold transition-all active:scale-[0.98] flex items-center justify-center gap-3">
                  Solicitar Acesso <ArrowRight size={16} />
                </button>
              </div>
              <p className="mt-6 text-center text-stone-600 font-sans text-[10px] uppercase tracking-widest">
                Sigilo Absoluto e Curadoria Personalizada
              </p>
            </div>
          </motion.div>
        </div>

        {/* Interactive Progress Indicators (Bottom) */}
        <div className="absolute bottom-16 left-1/2 -translate-x-1/2 flex gap-4 z-20">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="relative w-12 h-1 bg-stone-900 overflow-hidden">
              <motion.div 
                style={{ 
                  scaleX: useTransform(scrollYProgress, [0.1 + (i * 0.2), 0.3 + (i * 0.2)], [0, 1]),
                  opacity: useTransform(scrollYProgress, [0.1 + (i * 0.2), 0.3 + (i * 0.2)], [1, 1])
                }}
                className="absolute inset-0 bg-gold-600 origin-left"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default OffMarket
