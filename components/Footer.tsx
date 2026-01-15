
import React from 'react';
import { Instagram, Facebook, Twitter, MapPin, Clock, Phone, Bus } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-red text-white pt-16 sm:pt-20 md:pt-24 lg:pt-32 pb-10 sm:pb-12 overflow-hidden relative">
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 md:gap-16 mb-14 sm:mb-16 md:mb-20">
          
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tighter mb-4 sm:mb-5 md:mb-6 leading-none">
              Chez Gopi
            </h2>
            <p className="text-sm sm:text-base md:text-lg opacity-80 max-w-md leading-relaxed mb-6 sm:mb-8 md:mb-10">
              Pizzéria artisanale à Lingolsheim. Des produits frais, une pâte maison et une terrasse d'exception pour vos moments de convivialité.
            </p>
            <div className="flex gap-3 sm:gap-4">
              {[Instagram, Facebook].map((Icon, idx) => (
                <a key={idx} href="#" className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-brand-black hover:text-brand-red transition-all duration-300 hover:scale-110">
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Links Column */}
          <div className="lg:col-span-3 grid grid-cols-2 gap-5 sm:gap-6 md:gap-8">
            <div className="flex flex-col gap-4">
              <h4 className="font-bold uppercase tracking-widest text-brand-black mb-2 text-[10px] sm:text-xs">Explore</h4>
              <a href="#menu" className="opacity-70 hover:opacity-100 transition-opacity text-sm">Pizzas & Plats</a>
              <a href="#about" className="opacity-70 hover:opacity-100 transition-opacity text-sm">La Terrasse</a>
              <a href="#reviews" className="opacity-70 hover:opacity-100 transition-opacity text-sm">Livre d'Or</a>
              <a href="#faq" className="opacity-70 hover:opacity-100 transition-opacity text-sm">Accès & FAQ</a>
            </div>
            <div className="flex flex-col gap-4">
              <h4 className="font-bold uppercase tracking-widest text-brand-black mb-2 text-[10px] sm:text-xs">Services</h4>
              <a href="#" className="opacity-70 hover:opacity-100 transition-opacity text-sm">À emporter</a>
              <a href="#" className="opacity-70 hover:opacity-100 transition-opacity text-sm">Groupes</a>
              <a href="#" className="opacity-70 hover:opacity-100 transition-opacity text-sm">Privatisation</a>
            </div>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-4 flex flex-col gap-5 sm:gap-6 md:gap-8">
            <div className="flex gap-4 items-start">
              <MapPin className="text-brand-black flex-shrink-0" size={20} />
              <div>
                <h4 className="font-bold uppercase tracking-widest text-brand-black text-[10px] sm:text-xs">Adresse</h4>
                <p className="opacity-70 text-sm">133 Rue du Maréchal Foch<br />67380 Lingolsheim</p>
                <div className="flex items-center gap-2 mt-2 opacity-60 text-xs">
                  <Bus size={12} />
                  <span>Ligne 12 — Arrêt Croix</span>
                </div>
              </div>
            </div>
            <div className="flex gap-4 items-start">
              <Clock className="text-brand-black flex-shrink-0" size={20} />
              <div>
                <h4 className="font-bold uppercase tracking-widest text-brand-black text-[10px] sm:text-xs">Horaires</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-3 sm:gap-x-4 opacity-70 text-[12px] sm:text-[13px]">
                  <span>Lun: 12h-13h30</span>
                  <span>Jeu: 12h-13h30 / 19h-21h30</span>
                  <span>Mar: 12h-13h30 / 19h-21h30</span>
                  <span>Ven: 12h-13h30 / 19h-21h45</span>
                  <span>Mer: 12h-13h30 / 19h-21h30</span>
                  <span>Sam: 19h-21h45</span>
                  <span className="text-brand-black font-bold">Dim: Fermé</span>
                </div>
              </div>
            </div>
            <div className="flex gap-4 items-start">
              <Phone className="text-brand-black flex-shrink-0" size={20} />
              <div>
                <h4 className="font-bold uppercase tracking-widest text-brand-black text-[10px] sm:text-xs">Contact</h4>
                <p className="opacity-70 text-sm">03 88 77 91 00</p>
              </div>
            </div>
          </div>

        </div>

        <div className="border-t border-white/10 pt-8 sm:pt-10 md:pt-12 flex flex-col md:flex-row justify-between items-center gap-3 sm:gap-4 md:gap-6 text-[10px] sm:text-[11px] md:text-xs opacity-50">
          <p>© {new Date().getFullYear()} Pizzéria Chez Gopi. Lingolsheim.</p>
          <div className="flex gap-4 sm:gap-6 md:gap-8">
            <span className="uppercase tracking-widest">Fait avec amour à Strasbourg</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
