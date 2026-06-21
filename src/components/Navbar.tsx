"use client";

import { useState, useEffect } from "react";
import { Menu, X, MapPin, ShoppingBag } from "lucide-react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "O Nosso Menu", href: "#menu" },
    { name: "O Conceito", href: "#conceito" },
    { name: "Galeria", href: "#galeria" },
    { name: "Localização", href: "#localizacao" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "py-3 glass-nav shadow-sm"
          : "py-6 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex flex-col select-none group">
          <span className="font-serif text-2xl md:text-3xl font-bold tracking-wide text-acai-dark transition-colors duration-300 group-hover:text-acai-light">
            Açaí da Praia
          </span>
          <span className="text-[10px] uppercase tracking-[0.3em] font-semibold text-gold-sand -mt-1 pl-0.5">
            Premium Beach Bar
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-semibold tracking-wide text-acai-dark hover:text-gold-sand transition-colors duration-300 relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-gold-sand after:transition-all after:duration-300 hover:after:w-full"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Desktop CTA Buttons */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href="#localizacao"
            className="flex items-center gap-2 text-sm font-semibold text-acai-dark hover:text-gold-sand transition-colors duration-300"
          >
            <MapPin size={16} className="text-gold-sand" />
            <span>Visita-nos</span>
          </a>
          <a
            href="#menu"
            className="flex items-center gap-2 bg-acai-dark hover:bg-acai-medium text-white px-5 py-2.5 rounded-full text-sm font-semibold shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0"
          >
            <ShoppingBag size={16} className="text-gold-light" />
            <span>Pedir Agora</span>
          </a>
        </div>

        {/* Mobile Toggle Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden p-2 text-acai-dark hover:text-gold-sand transition-colors focus:outline-none"
          aria-label={isMobileMenuOpen ? "Fechar menu" : "Abrir menu"}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      <div
        className={`md:hidden absolute top-full left-0 right-0 glass-nav transition-all duration-300 ease-in-out origin-top ${
          isMobileMenuOpen
            ? "opacity-100 scale-y-100 py-6 border-b border-sand-dark/20"
            : "opacity-0 scale-y-0 pointer-events-none h-0 py-0"
        }`}
      >
        <div className="px-6 flex flex-col gap-4">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-base font-semibold text-acai-dark hover:text-gold-sand py-2 border-b border-sand-dark/10 transition-colors"
            >
              {link.name}
            </a>
          ))}
          <div className="flex flex-col gap-3 pt-2">
            <a
              href="#localizacao"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 border border-acai-dark/10 text-acai-dark py-3 rounded-full text-sm font-semibold hover:bg-sand-dark/20 transition-colors"
            >
              <MapPin size={18} className="text-gold-sand" />
              <span>Visita-nos na Praia</span>
            </a>
            <a
              href="#menu"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 bg-acai-dark hover:bg-acai-medium text-white py-3 rounded-full text-sm font-semibold shadow-md transition-colors"
            >
              <ShoppingBag size={18} className="text-gold-light" />
              <span>Pedir Agora</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
