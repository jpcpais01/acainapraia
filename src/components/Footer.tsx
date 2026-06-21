"use client";

import { useState, useEffect } from "react";
import { MapPin, Clock, Phone, Mail, Instagram, Compass, ExternalLink, Heart } from "lucide-react";

export default function Footer() {
  const [isOpen, setIsOpen] = useState<boolean | null>(null);

  useEffect(() => {
    // Check open status client-side only to prevent hydration mismatches
    const checkOpenStatus = () => {
      const now = new Date();
      // Adjusting to Portugal Local Time (WET/WEST, UTC+0 or UTC+1 depending on DST)
      // Since local time is handled by the browser, we check the local hour.
      const hour = now.getHours();
      const day = now.getDay(); // 0 is Sunday, 6 is Saturday

      // Open everyday from 10:00 to 20:00
      if (hour >= 10 && hour < 20) {
        setIsOpen(true);
      } else {
        setIsOpen(false);
      }
    };

    checkOpenStatus();
    // Refresh status every minute
    const interval = setInterval(checkOpenStatus, 60000);
    return () => clearInterval(interval);
  }, []);

  const currentYear = new Date().getFullYear();

  return (
    <footer id="localizacao" className="bg-acai-dark text-white pt-24 pb-12 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute bottom-[-10%] right-[-10%] w-[400px] h-[400px] rounded-full bg-gold-sand/10 blur-[100px] pointer-events-none" />
      <div className="absolute top-[-10%] left-[-10%] w-[300px] h-[300px] rounded-full bg-acai-light/10 blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Upper Footer Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 pb-16 border-b border-white/10">
          
          {/* Brand Info */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <a href="#" className="flex flex-col select-none group w-fit">
              <span className="font-serif text-3xl font-bold tracking-wide text-white transition-colors duration-300 group-hover:text-gold-sand">
                Açaí da Praia
              </span>
              <span className="text-[10px] uppercase tracking-[0.3em] font-semibold text-gold-sand -mt-1 pl-0.5">
                Premium Beach Bar
              </span>
            </a>
            <p className="text-sm text-white/70 leading-relaxed max-w-sm">
              O ponto de encontro perfeito na praia da Falésia. Açaí biológico de comércio justo, preparados à beira-mar com amor, música e boas energias.
            </p>
            {/* Social Icons */}
            <div className="flex gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-white/15 hover:border-gold-sand flex items-center justify-center text-white hover:text-gold-sand hover:bg-white/5 transition-all duration-300"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-white/15 hover:border-gold-sand flex items-center justify-center text-white hover:text-gold-sand hover:bg-white/5 transition-all duration-300"
                aria-label="TikTok"
              >
                <svg
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  className="w-4.5 h-4.5"
                  aria-hidden="true"
                >
                  <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.17-2.86-.74-3.95-1.72-.1.08-.21.17-.3.26-.06 2.8-.02 5.61-.04 8.41-.09 3.19-1.46 6.44-4.53 7.76-3.11 1.4-7.05.81-9.43-1.63-2.61-2.6-2.91-7.16-.67-10.08 2.06-2.73 5.92-3.66 9.13-2.2v4.14c-1.8-.75-4.04-.37-5.38 1.11-1.39 1.48-1.45 4.02-.13 5.62 1.34 1.69 3.97 1.95 5.56.59.85-.7 1.18-1.8 1.15-2.88.02-3.62.01-7.24.01-10.86-1.57-.15-3.15-.75-4.29-1.9-1.07-1.06-1.56-2.58-1.56-4.09H12.52z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Opening Hours with Dynamic Badge */}
          <div className="lg:col-span-3 flex flex-col gap-6">
            <h3 className="font-serif text-lg font-bold tracking-wide text-gold-sand">
              Horários de Praia
            </h3>
            <ul className="flex flex-col gap-3 text-sm text-white/80">
              <li className="flex items-center gap-2">
                <Clock size={16} className="text-gold-sand" />
                <span>Todos os dias: 10:00 – 20:00</span>
              </li>
            </ul>

            {/* Dynamic Status Badge */}
            {isOpen !== null && (
              <div className="flex items-center mt-2">
                {isOpen ? (
                  <span className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/35 px-4 py-1.5 rounded-full text-xs font-bold text-emerald-400">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    Aberto Agora
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-2 bg-red-500/10 border border-red-500/35 px-4 py-1.5 rounded-full text-xs font-bold text-red-400">
                    <span className="w-2 h-2 rounded-full bg-red-400" />
                    Fechado • Abre às 10h
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Location & Directions */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <h3 className="font-serif text-lg font-bold tracking-wide text-gold-sand">
              Onde Estamos
            </h3>
            <div className="flex flex-col gap-4 text-sm text-white/80">
              <p className="flex items-start gap-3 leading-relaxed">
                <MapPin size={18} className="text-gold-sand mt-0.5 flex-shrink-0" />
                <span>Avenida da Praia da Falésia, Quiosque 4, 8200-593 Albufeira, Algarve, Portugal</span>
              </p>
              <div className="flex flex-col gap-2.5 pt-2">
                <a
                  href="https://maps.google.com/?q=Praia+da+Falesia+Albufeira"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 border border-white/10 text-white px-5 py-3 rounded-full text-sm font-semibold transition-all duration-300 w-full"
                >
                  <Compass size={16} className="text-gold-sand" />
                  <span>Obter Direções Google Maps</span>
                  <ExternalLink size={14} className="opacity-60" />
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Lower Footer (Copyright and Author) */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/50 font-medium">
          <p>© {currentYear} Açaí da Praia. Todos os direitos reservados.</p>
          <p className="flex items-center gap-1">
            Feito com <Heart size={10} className="text-gold-sand fill-gold-sand" /> na Costa de Portugal.
          </p>
        </div>

      </div>
    </footer>
  );
}
