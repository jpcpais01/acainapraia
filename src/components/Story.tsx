"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Check } from "lucide-react";

export default function Story() {
  const highlights = [
    "Açaí biológico importado diretamente de cooperativas locais no Amazonas.",
    "Adoçado apenas de forma natural (opções sem açúcar ou com mel de flores silvestres).",
    "Bebidas e taças preparadas no momento para máxima frescura e nutrientes.",
    "Um espaço eco-consciente com embalagens 100% biodegradáveis.",
  ];

  return (
    <section id="conceito" className="py-24 bg-white relative overflow-hidden">
      <div className="absolute top-1/2 left-[-10%] w-[400px] h-[400px] rounded-full bg-gold-sand/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Side: Images Grid (Asymmetrical Layout) */}
          <div className="lg:col-span-6 relative">
            <div className="relative w-full aspect-[4/5] sm:aspect-square md:aspect-[4/5] max-w-[500px] mx-auto">
              
              {/* Back Decorative Frame */}
              <div className="absolute inset-0 bg-gold-sand/10 rounded-[2.5rem] transform translate-x-4 translate-y-4 -rotate-2" />
              
              {/* Main Image */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className="absolute inset-0 rounded-[2.5rem] overflow-hidden shadow-xl border-4 border-sand-light"
              >
                <Image
                  src="/images/lifestyle_beach.png"
                  alt="Momento descontraído no Açaí da Praia"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
              </motion.div>

              {/* Foreground Small Floating Card */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="absolute bottom-6 right-[-20px] md:right-[-40px] bg-acai-dark text-white p-6 rounded-2xl shadow-2xl max-w-[260px] border border-gold-sand/20"
              >
                <p className="font-serif text-3xl font-bold text-gold-sand">100%</p>
                <h4 className="text-sm font-semibold mb-1">Puro & Energético</h4>
                <p className="text-xs text-white/70 leading-relaxed">
                  Sem misturas industriais ou corantes. Apenas a polpa pura e fresca do fruto sagrado.
                </p>
              </motion.div>
            </div>
          </div>

          {/* Right Side: Copywriting */}
          <div className="lg:col-span-6 flex flex-col">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-xs uppercase tracking-[0.2em] font-semibold text-gold-sand mb-3"
            >
              A Nossa História
            </motion.span>
            
            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-acai-dark mb-6 leading-tight"
            >
              Da Floresta Tropical para a Costa Portuguesa
            </motion.h2>
            
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-base sm:text-lg text-acai-medium/80 mb-6 leading-relaxed"
            >
              O Açaí da Praia nasceu do desejo de trazer o verdadeiro açaí selvagem — colhido de forma sustentável na Amazónia — e combiná-lo com a leveza do estilo de vida costeiro do nosso país. 
            </motion.p>
            
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-sm sm:text-base text-acai-medium/70 mb-8 leading-relaxed"
            >
              Acreditamos que a comida deve ser uma fonte de energia pura. Por isso, eliminamos os xaropes açucarados artificiais e preparamos cada taça como uma obra de arte: combinando a textura densa do açaí puro com granola artesanal tostada em pequenos lotes e frutas frescas selecionadas todas as manhãs nos mercados locais.
            </motion.p>

            {/* List Highlights */}
            <ul className="flex flex-col gap-4">
              {highlights.map((item, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <span className="mt-1 flex items-center justify-center w-5 h-5 rounded-full bg-gold-light text-gold-sand border border-gold-sand/20 flex-shrink-0">
                    <Check size={12} className="stroke-[3]" />
                  </span>
                  <span className="text-sm sm:text-base font-semibold text-acai-dark/95 leading-snug">
                    {item}
                  </span>
                </motion.li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
}
