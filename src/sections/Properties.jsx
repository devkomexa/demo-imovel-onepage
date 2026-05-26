import React, { useRef } from 'react'
import { motion, useScroll, useTransform, useInView } from 'framer-motion'

const properties = [
  {
    id: 1,
    title: "Estrela do Vale",
    subtitle: "Onde a qualidade de vida dita o tom",
    description: "Ideal para quem deseja morar, trabalhar, investir e se divertir, com infraestrutura planejada para as pessoas e os pets. Com lotes comerciais e residenciais.",
    tags: ["Em obra", "Juiz de Fora", "Bairro e parque", "Zona Norte"],
    images: [
      "https://estrelaurbanidade.com.br/images/uploads/posts/drone-estrela-do-vale_1736526568.webp",
      "https://estrelaurbanidade.com.br/images/uploads/posts/praca-estrela-do-vale_1736526568.webp",
      "https://estrelaurbanidade.com.br/images/uploads/posts/praca-estrela-do-vale-1_1736526568.webp"
    ]
  },
  {
    id: 2,
    title: "Estrela do Bosque",
    subtitle: "Conectado à sua essência",
    description: "Um empreendimento que conecta Juiz de Fora à sua essência. Um lugar que respira conforto e inovação, conectado à natureza.",
    tags: ["Em obra", "Juiz de Fora", "Condomínio Fechado", "Cidade alta"],
    images: [
      "https://estrelaurbanidade.com.br/images/uploads/posts/desktop/whatsapp-image-2023-10-19-at-090610-11_1736261353.webp",
      "https://estrelaurbanidade.com.br/images/uploads/posts/desktop/whatsapp-image-2023-10-19-at-090610-2_1736261351.webp"
    ]
  },
  {
    id: 3,
    title: "Estrela do Parque",
    subtitle: "O encontro entre as pessoas",
    description: "Desenvolvido em conjunto com as pessoas da cidade, em uma metodologia de imersão e cocriação, e as melhores práticas incorporadas.",
    tags: ["Entregue", "Juiz de Fora", "Zona leste", "Parque Bom Jardim"],
    images: [
      "https://estrelaurbanidade.com.br/images/uploads/posts/desktop/dji-0106_1738843713.webp",
      "https://estrelaurbanidade.com.br/images/uploads/posts/desktop/dji-0109_1738843713.webp"
    ]
  },
  {
    id: 4,
    title: "Estrela do Lago",
    subtitle: "Conectado à natureza",
    description: "Pensado para priorizar e valorizar as pessoas e sua qualidade de vida. Residencial inspirado no ar, na água e no verde.",
    tags: ["Entregue", "Juiz de Fora", "Condomínio Fechado", "Cidade alta"],
    images: [
      "https://estrelaurbanidade.com.br/images/uploads/posts/desktop/dji-0075_1738843890.webp",
      "https://estrelaurbanidade.com.br/images/uploads/posts/dji-0978_1736778652.gif"
    ]
  },
  {
    id: 5,
    title: "Estrela Alta Business",
    subtitle: "Um lugar de grandes negócios",
    description: "O primeiro condomínio empresarial de Juiz de Fora. Infraestrutura completa com 32 lotes e segurança com IA.",
    tags: ["Em obra", "Juiz de Fora", "Zona Sul", "Condomínio empresarial"],
    images: [
      "https://estrelaurbanidade.com.br/images/uploads/posts/03-eubn-guarita-noite-final_1736777820.gif",
      "https://estrelaurbanidade.com.br/images/uploads/posts/01-eubn-aerea-geral-final_1736777819.gif"
    ]
  }
]

const SplitText = ({ text, className }) => {
  const words = text.split(" ")
  return (
    <h3 className={className}>
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden mr-3 last:mr-0 pb-1">
          <motion.span
            initial={{ y: "100%" }}
            whileInView={{ y: 0 }}
            transition={{ duration: 0.8, ease: [0.215, 0.61, 0.355, 1], delay: i * 0.1 }}
            viewport={{ once: true }}
            className="inline-block"
          >
            {word}
          </motion.span>
        </span>
      ))}
    </h3>
  )
}

const PropertyItem = ({ property }) => {
  const containerRef = useRef(null)
  
  return (
    <li className="relative min-h-screen border-b border-stone-800 last:border-0 py-32 flex flex-col lg:flex-row gap-16">
      {/* Sticky Left Column */}
      <div className="w-full lg:w-1/2 lg:sticky lg:top-32 h-fit">
        <ul className="flex flex-wrap gap-2 mb-8">
          {property.tags.map((tag, i) => (
            <motion.li
              key={i}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className={`text-[10px] uppercase tracking-widest px-3 py-1 border ${
                tag === 'Em obra' ? 'border-amber-500 text-amber-500' : 
                tag === 'Entregue' ? 'border-emerald-500 text-emerald-500' : 
                'border-stone-600 text-stone-400'
              }`}
            >
              {tag}
            </motion.li>
          ))}
        </ul>

        <SplitText 
          text={property.title} 
          className="font-serif text-5xl md:text-7xl text-stone-100 mb-6 uppercase leading-tight" 
        />
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <span className="text-gold-500 font-sans tracking-[0.2em] uppercase text-sm block mb-4 italic">
            {property.subtitle}
          </span>
          <p className="font-sans text-stone-400 text-lg leading-relaxed max-w-md mb-12">
            {property.description}
          </p>

          <button className="group flex items-center gap-4 text-stone-100 uppercase tracking-[0.3em] text-xs font-bold hover:text-gold-500 transition-colors">
            <span>Ver detalhes</span>
            <div className="w-12 h-[1px] bg-stone-700 group-hover:bg-gold-500 group-hover:w-16 transition-all duration-500" />
          </button>
        </motion.div>
      </div>

      {/* Scrolling Right Column (Gallery) */}
      <div className="w-full lg:w-1/2 flex flex-col gap-8">
        {property.images.map((img, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, margin: "-100px" }}
            className="aspect-[4/3] overflow-hidden rounded-sm bg-stone-800"
          >
            <img 
              src={img} 
              alt={`${property.title} View ${i + 1}`} 
              className="w-full h-full object-cover grayscale-[0.5] hover:grayscale-0 transition-all duration-1000"
            />
          </motion.div>
        ))}
      </div>
    </li>
  )
}

const Properties = () => {
  return (
    <section id="properties" className="bg-stone-950 py-32">
      <div className="max-w-7xl mx-auto px-6">
        <header className="mb-32">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-gold-500 font-sans tracking-[0.4em] uppercase mb-4 block text-center"
          >
            Portfólio Exclusivo
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="font-serif text-5xl md:text-8xl text-stone-100 text-center uppercase"
          >
            Nossos <br />
            <span className="italic text-stone-500">Empreendimentos</span>
          </motion.h2>
        </header>

        <ul className="flex flex-col">
          {properties.map(property => (
            <PropertyItem key={property.id} property={property} />
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Properties
