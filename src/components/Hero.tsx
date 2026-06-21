"use client";

import { motion } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative min-h-[95vh] pt-32 pb-16 flex items-center bg-sand-light overflow-hidden">
      {/* Decorative Beach-like blur backgrounds */}
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-gold-sand/15 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] rounded-full bg-acai-light/5 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Side: Typography and Content */}
        <div className="lg:col-span-7 flex flex-col justify-center text-center lg:text-left z-10">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center justify-center lg:justify-start gap-2 bg-gold-light/40 border border-gold-sand/20 px-4 py-1.5 rounded-full w-fit mx-auto lg:mx-0 mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-gold-sand animate-ping" />
            <span className="text-xs uppercase tracking-wider font-semibold text-acai-dark">
              Aberto Agora na Praia da Falésia
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-[5.5rem] font-bold text-acai-dark leading-[1.05] tracking-tight mb-6"
          >
            O sabor do Amazonas com a brisa do{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-acai-light to-gold-sand">
              Atlântico
            </span>
            .
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-base sm:text-lg md:text-xl text-acai-medium/80 max-w-xl mx-auto lg:mx-0 mb-10 leading-relaxed font-medium"
          >
            Delicie-se com o nosso açaí 100% biológico, cremoso e preparado na hora. 
            Uma fusão tropical irresistível servida num refúgio boho à beira-mar.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
          >
            <a
              href="#menu"
              className="group flex items-center justify-center gap-2 w-full sm:w-auto bg-acai-dark hover:bg-acai-medium text-white px-8 py-4 rounded-full text-base font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0"
            >
              <span>Explorar Menu</span>
              <ArrowRight size={18} className="text-gold-light group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#localizacao"
              className="flex items-center justify-center gap-2 w-full sm:w-auto bg-white hover:bg-sand-dark/45 text-acai-dark border border-sand-dark px-8 py-4 rounded-full text-base font-semibold transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0"
            >
              <MapPin size={18} className="text-gold-sand" />
              <span>Visita-nos</span>
            </a>
          </motion.div>

          {/* Social Proof Badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="mt-12 pt-8 border-t border-sand-dark/30 flex flex-wrap justify-center lg:justify-start gap-8"
          >
            <div className="text-left">
              <p className="font-serif text-2xl font-bold text-acai-dark">100%</p>
              <p className="text-xs uppercase tracking-wider text-acai-medium/60 font-semibold">Artesanal & Natural</p>
            </div>
            <div className="text-left">
              <p className="font-serif text-2xl font-bold text-acai-dark">0%</p>
              <p className="text-xs uppercase tracking-wider text-acai-medium/60 font-semibold">Xaropes Artificiais</p>
            </div>
            <div className="text-left">
              <p className="font-serif text-2xl font-bold text-acai-dark">5★</p>
              <p className="text-xs uppercase tracking-wider text-acai-medium/60 font-semibold">Avaliação Local</p>
            </div>
          </motion.div>
        </div>

        {/* Right Side: Visual Asset Container */}
        <div className="lg:col-span-5 relative w-full h-[320px] sm:h-[450px] lg:h-[600px] z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative w-full h-full animate-float"
          >
            {/* Main Image Frame (Organic border shape or bento-box rounded) */}
            <div className="relative w-full h-full rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white">
              <Image
                src="/images/hero_beach_acai.png"
                alt="Taça de açaí fresca servida no bar de praia"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
            
            {/* Small Floating Card: Recipe Highlight */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="absolute bottom-6 left-[-20px] sm:left-[-40px] glass-card p-4 rounded-2xl shadow-xl flex items-center gap-3 max-w-[240px] border border-white/80"
            >
              <div className="w-12 h-12 rounded-xl bg-gold-sand/20 flex items-center justify-center text-lg">
                🥥
              </div>
              <div>
                <p className="text-xs font-semibold text-acai-dark/60 uppercase tracking-wider">A nossa receita</p>
                <p className="text-sm font-bold text-acai-dark leading-tight">Polpa Pura com Coco & Granola de Mel</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
