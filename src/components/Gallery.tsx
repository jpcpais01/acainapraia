"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Instagram, Heart, MessageCircle } from "lucide-react";

type GalleryItem = {
  id: string;
  src: string;
  alt: string;
  gridClass: string;
  likes: string;
  comments: string;
};

export default function Gallery() {
  const galleryItems: GalleryItem[] = [
    {
      id: "gal-1",
      src: "/images/lifestyle_beach.png",
      alt: "Amigos a partilhar taças de açaí no pôr do sol",
      gridClass: "md:col-span-2 md:row-span-2 h-[350px] md:h-[600px]",
      likes: "248",
      comments: "18",
    },
    {
      id: "gal-2",
      src: "/images/acai_classic_bowl.png",
      alt: "Taça clássica com banana e morango",
      gridClass: "md:col-span-1 md:row-span-1 h-[220px] md:h-[285px]",
      likes: "182",
      comments: "9",
    },
    {
      id: "gal-3",
      src: "/images/acai_smoothie.png",
      alt: "Smoothie fresco de açaí no copo",
      gridClass: "md:col-span-1 md:row-span-1 h-[220px] md:h-[285px]",
      likes: "154",
      comments: "7",
    },
    {
      id: "gal-4",
      src: "/images/hero_beach_acai.png",
      alt: "Açaí da Praia com vista para o mar",
      gridClass: "md:col-span-2 md:row-span-1 h-[220px] md:h-[285px]",
      likes: "312",
      comments: "25",
    },
  ];

  return (
    <section id="galeria" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div className="mb-6 md:mb-0 max-w-xl">
            <span className="text-xs uppercase tracking-[0.2em] font-semibold text-gold-sand mb-3 block">
              @acaidapraia.algarve
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-acai-dark">
              Vibes de Praia & Açaí Puro
            </h2>
          </div>
          <div>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-acai-dark hover:bg-acai-medium text-white px-6 py-3 rounded-full text-sm font-bold shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5"
            >
              <Instagram size={18} className="text-gold-light" />
              <span>Seguir no Instagram</span>
            </a>
          </div>
        </div>

        {/* Gallery Masonry-like Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {galleryItems.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className={`relative overflow-hidden rounded-[2rem] group shadow-md border-4 border-sand-light ${item.gridClass}`}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />

              {/* Instagram Hover Overlay */}
              <div className="absolute inset-0 bg-acai-dark/65 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center text-white">
                <Instagram size={28} className="text-gold-sand mb-4 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300" />
                
                {/* Stats */}
                <div className="flex gap-6 text-sm font-bold tracking-wide transform translate-y-3 group-hover:translate-y-0 transition-transform duration-300 delay-75">
                  <span className="flex items-center gap-1.5">
                    <Heart size={16} className="fill-white stroke-none" />
                    {item.likes}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MessageCircle size={16} className="fill-white stroke-none" />
                    {item.comments}
                  </span>
                </div>
                
                <span className="text-xs text-gold-light/80 uppercase tracking-widest mt-6 font-semibold transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-100">
                  Ver Publicação
                </span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
