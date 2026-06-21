"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Flame, Award, Heart } from "lucide-react";
import Image from "next/image";

type MenuItem = {
  id: string;
  name: string;
  price: string;
  description: string;
  image: string;
  badge?: string;
  badgeType?: "popular" | "healthy" | "new";
  ingredients: string[];
};

export default function InteractiveMenu() {
  const [activeTab, setActiveTab] = useState<"bowls" | "smoothies" | "extras">("bowls");

  const categories = [
    { id: "bowls", name: "Taças de Açaí" },
    { id: "smoothies", name: "Smoothies & Batidos" },
    { id: "extras", name: "Toppings & Extras" },
  ];

  const menuItems: Record<"bowls" | "smoothies" | "extras", MenuItem[]> = {
    bowls: [
      {
        id: "bowl-classic",
        name: "Bowl Falésia (O Clássico)",
        price: "7.90",
        description: "A nossa taça de assinatura. Açaí denso e cremoso, servido com banana fatiada, morangos frescos, granola artesanal crocante e um fio de mel de flores silvestres.",
        image: "/images/acai_classic_bowl.png",
        badge: "Mais Vendido",
        badgeType: "popular",
        ingredients: ["Açaí Puro", "Granola de Mel", "Morangos", "Banana", "Mel Silvestre"],
      },
      {
        id: "bowl-tropical",
        name: "Amazonas Boho",
        price: "8.90",
        description: "Uma explosão exótica e refrescante. Açaí puro emparelhado com manga fresca, polpa de maracujá, lascas de coco tostado e sementes de cânhamo biológicas.",
        image: "/images/hero_beach_acai.png",
        badge: "Super Tropical",
        badgeType: "new",
        ingredients: ["Açaí Puro", "Manga", "Maracujá", "Coco Tostado", "Sementes de Cânhamo"],
      },
      {
        id: "bowl-protein",
        name: "Energy Fit Proteico",
        price: "9.20",
        description: "Ideal para recarregar energias depois do surf. Açaí batido com proteína de ervilha, manteiga de amendoim 100% artesanal, sementes de chia e banana.",
        image: "/images/lifestyle_beach.png",
        badge: "Fit Proteico",
        badgeType: "healthy",
        ingredients: ["Açaí", "Proteína Vegana", "Manteiga de Amendoim", "Chia", "Banana"],
      },
    ],
    smoothies: [
      {
        id: "smoothie-praia",
        name: "Praia Dourada",
        price: "5.50",
        description: "Bebida suave e altamente nutritiva. Batido refrescante de açaí com banana, leite de amêndoa cremoso e um toque de hortelã-pimenta do nosso jardim.",
        image: "/images/acai_smoothie.png",
        badge: "Muito Fresco",
        badgeType: "popular",
        ingredients: ["Açaí", "Banana", "Leite de Amêndoa", "Hortelã-pimenta"],
      },
      {
        id: "smoothie-green",
        name: "Super Green Detox",
        price: "5.90",
        description: "Uma dose de energia limpa e alcalinizante. Açaí batido com folhas de espinafres frescos, spirulina biológica, maçã verde e água de coco.",
        image: "/images/acai_smoothie.png",
        badge: "Superfood",
        badgeType: "healthy",
        ingredients: ["Açaí", "Espinafres", "Spirulina", "Maçã Verde", "Água de Coco"],
      },
      {
        id: "smoothie-berries",
        name: "Silvestre Booster",
        price: "5.80",
        description: "Cheio de antioxidantes. Açaí combinado com mirtilos silvestres, framboesas esmagadas, leite de aveia sem glúten e xarope de agave.",
        image: "/images/acai_smoothie.png",
        badge: "Novidade",
        badgeType: "new",
        ingredients: ["Açaí", "Mirtilos", "Framboesas", "Leite de Aveia", "Agave"],
      },
    ],
    extras: [
      {
        id: "extra-peanut",
        name: "Manteiga de Amendoim Caseira",
        price: "1.20",
        description: "100% amendoim tostado e triturado no nosso bar. Textura cremosa e sabor rico para a tua taça favorita.",
        image: "/images/acai_classic_bowl.png",
        ingredients: ["Amendoim Tostado", "Flor de Sal"],
      },
      {
        id: "extra-granola",
        name: "Granola Sem Glúten Extra",
        price: "1.00",
        description: "Feita à mão no bar. Aveia sem glúten, amêndoas do Algarve, sementes de abóbora e um toque de canela caramelizada com mel.",
        image: "/images/acai_classic_bowl.png",
        badge: "Artesanal",
        badgeType: "healthy",
        ingredients: ["Aveia Sem Glúten", "Amêndoas", "Sementes", "Mel", "Canela"],
      },
      {
        id: "extra-fruits",
        name: "Seleção de Frutas da Época",
        price: "1.50",
        description: "Dose extra das tuas frutas preferidas cortadas na hora: morangos, kiwi, manga ou mirtilos.",
        image: "/images/acai_classic_bowl.png",
        ingredients: ["Frutas Frescas"],
      },
    ],
  };

  const getBadgeStyles = (type?: "popular" | "healthy" | "new") => {
    switch (type) {
      case "popular":
        return {
          bg: "bg-red-50 text-red-700 border-red-100",
          icon: <Flame size={12} className="inline mr-1" />,
        };
      case "healthy":
        return {
          bg: "bg-green-50 text-green-700 border-green-100",
          icon: <Heart size={12} className="inline mr-1" />,
        };
      case "new":
        return {
          bg: "bg-amber-50 text-amber-700 border-amber-100",
          icon: <Award size={12} className="inline mr-1" />,
        };
      default:
        return {
          bg: "bg-gray-50 text-gray-700 border-gray-100",
          icon: null,
        };
    }
  };

  return (
    <section id="menu" className="py-24 bg-sand-light relative overflow-hidden">
      {/* Decorative Ornaments */}
      <div className="absolute top-0 right-10 w-[300px] h-[300px] rounded-full bg-acai-light/5 blur-[80px] pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-[300px] h-[300px] rounded-full bg-gold-sand/10 blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.2em] font-semibold text-gold-sand mb-3 block">
            Frescura Diária
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-acai-dark mb-4">
            O Nosso Menu Tropical
          </h2>
          <p className="text-sm sm:text-base text-acai-medium/75 leading-relaxed font-medium">
            Escolhe entre as nossas taças nutritivas, smoothies super refrescantes ou personaliza tudo com os nossos toppings biológicos.
          </p>
        </div>

        {/* Categories Tab Buttons */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex bg-sand-dark/30 p-1.5 rounded-full border border-sand-dark/40 shadow-inner">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveTab(category.id as any)}
                className={`px-5 py-2.5 sm:px-8 rounded-full text-xs sm:text-sm font-bold tracking-wide transition-all duration-300 ${
                  activeTab === category.id
                    ? "bg-acai-dark text-white shadow-md"
                    : "text-acai-medium/70 hover:text-acai-dark"
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>

        {/* Menu Items Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {menuItems[activeTab].map((item) => {
              const badgeStyle = getBadgeStyles(item.badgeType);
              return (
                <motion.div
                  layout
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  className="glass-card rounded-[2rem] overflow-hidden flex flex-col group hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5"
                >
                  {/* Card Image Cover */}
                  <div className="relative w-full h-56 bg-sand-dark/20 overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    
                    {/* Badge Overlay */}
                    {item.badge && (
                      <span className={`absolute top-4 left-4 border px-3 py-1 rounded-full text-[10px] uppercase tracking-wider font-bold shadow-sm ${badgeStyle.bg}`}>
                        {badgeStyle.icon}
                        {item.badge}
                      </span>
                    )}
                    
                    {/* Price Tag Overlay */}
                    <span className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-1.5 rounded-full text-sm font-extrabold text-acai-dark shadow-sm">
                      €{item.price}
                    </span>
                  </div>

                  {/* Card Details */}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-xl font-bold text-acai-dark mb-2 font-serif tracking-wide group-hover:text-acai-light transition-colors">
                        {item.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-acai-medium/70 leading-relaxed mb-4">
                        {item.description}
                      </p>
                    </div>

                    <div>
                      {/* Ingredients list */}
                      <div className="flex flex-wrap gap-1.5 pt-4 border-t border-sand-dark/30">
                        {item.ingredients.map((ing, idx) => (
                          <span
                            key={idx}
                            className="bg-sand-dark/20 text-acai-medium/80 text-[10px] px-2 py-0.5 rounded-md font-semibold"
                          >
                            {ing}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
        
        {/* Footnote */}
        <div className="text-center mt-12 text-xs sm:text-sm text-acai-medium/60 font-medium">
          * Para pedidos de take-away ou reservas de eventos, contacta-nos diretamente. Alergénios disponíveis mediante consulta.
        </div>

      </div>
    </section>
  );
}
