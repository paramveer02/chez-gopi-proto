import React from "react";
import { motion } from "framer-motion";
import { Heart, Users, Sparkles } from "lucide-react";

const collageImages = [
  {
    src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=900&auto=format&fit=crop",
    alt: "Cuisine en service",
    className: "lg:col-span-2 lg:row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=900&auto=format&fit=crop",
    alt: "Plats partages",
    className: "lg:col-span-2 lg:row-span-3",
  },
  {
    src: "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?q=80&w=900&auto=format&fit=crop",
    alt: "Equipe en cuisine",
    className: "lg:col-span-2 lg:row-span-2",
  },
];

const OurStory: React.FC = () => {
  return (
    <section className="relative pt-16 sm:pt-20 md:pt-24 lg:pt-32 pb-4 sm:pb-6 md:pb-8 lg:pb-10 overflow-hidden bg-brand-cream">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(179,43,43,0.06),_transparent_55%)]"></div>
      <div className="absolute inset-0 bg-[linear-gradient(135deg,_transparent_30%,_rgba(248,197,69,0.08)_50%,_transparent_70%)]"></div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 0.8 }}
          className="flex flex-col lg:flex-row gap-10 lg:gap-16 items-start lg:items-end mb-10 sm:mb-12"
        >
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-[10px] sm:text-xs font-black uppercase tracking-[0.35em] text-brand-red mb-4">
              <Sparkles size={14} />
              Notre Famille
            </span>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tighter text-brand-dark mb-5">
              Une Histoire <span className="text-brand-red">de Famille</span>
            </h2>
            <p className="text-base sm:text-lg text-brand-dark/80 leading-relaxed">
              Chez Gopi est né d'un amour transmis de génération en génération.
              La cuisine devient un lieu de partage, de rires et de gestes
              précis, où chaque plat raconte notre histoire et notre fierté
              artisanale.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/90 border border-brand-red/10 shadow-sm">
              <Heart size={16} className="text-brand-red" />
              <span className="text-[10px] sm:text-xs font-black uppercase tracking-widest text-brand-red">
                Fait Maison
              </span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/90 border border-brand-red/10 shadow-sm">
              <Users size={16} className="text-brand-red" />
              <span className="text-[10px] sm:text-xs font-black uppercase tracking-widest text-brand-red">
                Esprit de Famille
              </span>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-6 lg:grid-rows-6 gap-4 sm:gap-5">
          {collageImages.map((img, idx) => (
            <motion.div
              key={img.alt}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: idx * 0.05 }}
              whileHover={{ scale: 1.01 }}
              className={`group relative overflow-hidden rounded-[20px] sm:rounded-[24px] shadow-lg border border-white/50 bg-white ${img.className}`}
            >
              <motion.img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] aspect-[4/3] sm:aspect-[3/2] lg:aspect-auto"
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </motion.div>
          ))}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-3 lg:row-span-2 rounded-[24px] sm:rounded-[28px] bg-white/95 border border-brand-red/10 shadow-[0_24px_60px_rgba(45,24,24,0.12)] ring-1 ring-white/50 p-5 sm:p-6 flex flex-col relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-white via-white to-brand-red/5 opacity-90"></div>
            <div className="relative z-10 flex flex-col h-full">
              <div>
                <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-brand-dark mb-3">
                  Les Coulisses de la Maison
                </h3>
                <p className="text-sm sm:text-base text-brand-dark/80 leading-relaxed mb-3">
                  Ici, chaque service est un ballet familial. Les mains se
                  relayent, les recettes se transmettent, et l'accueil garde
                  cette chaleur authentique que l'on ressent dès le premier pas
                  dans la salle.
                </p>
                <p className="text-sm sm:text-base text-brand-dark/70 leading-relaxed">
                  Derrière chaque pizza, il y a un souvenir, une histoire, et
                  une promesse: vous servir comme à la maison, avec sincérité et
                  passion.
                </p>
              </div>
              <div className="mt-4 flex items-center gap-3 text-[10px] sm:text-xs font-black uppercase tracking-widest text-brand-red">
                <span className="h-[2px] w-12 bg-brand-red/40"></span>
                Famille • Atelier • Tradition
              </div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-3 lg:row-span-2 rounded-[24px] sm:rounded-[28px] bg-gradient-to-br from-brand-red via-brand-red/95 to-brand-red/80 text-white shadow-[0_28px_70px_rgba(179,43,43,0.35)] ring-1 ring-white/15 p-5 sm:p-6 flex flex-col relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.2),_transparent_55%)] opacity-80"></div>
            <div className="relative z-10 flex flex-col h-full">
              <div>
                <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight mb-3">
                  Des Gestes Simples, Une Grande Histoire
                </h3>
                <p className="text-sm sm:text-base text-white/85 leading-relaxed mb-3">
                  La pâte est étirée à la main, les ingrédients sont choisis
                  avec soin, et les sourires ne manquent jamais. Chaque détail
                  rend hommage à l'esprit italien et au coeur alsacien.
                </p>
                <p className="text-sm sm:text-base text-white/75 leading-relaxed">
                  Notre famille cuisine pour la vôtre, avec cette attention
                  discrète qui transforme un repas en un souvenir.
                </p>
              </div>
              <div className="mt-4 flex items-center gap-3 text-[10px] sm:text-xs font-black uppercase tracking-widest text-white">
                <span className="h-[2px] w-12 bg-white/40"></span>
                Authentique • Chaleureux • Partage
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-3 sm:h-4 md:h-6 bg-gradient-to-b from-transparent to-brand-cream/90"></div>
    </section>
  );
};

export default OurStory;
