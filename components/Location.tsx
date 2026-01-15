
import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Navigation, ExternalLink, Bus } from 'lucide-react';

const Location: React.FC = () => {
  const address = "133 Rue du Maréchal Foch, 67380 Lingolsheim";
  const googleMapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address)}`;
  const embedUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2640.457816158522!2d7.681155376846!3d48.558356071292!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4796ca914945d947%3A0xc66513476831d87e!2s133%20Rue%20du%20Mar%C3%A9chal%20Foch%2C%2067380%20Lingolsheim!5e0!3m2!1sfr!2sfr!4v1709123456789!5m2!1sfr!2sfr";

  return (
    <section id="contact" className="relative py-16 sm:py-20 md:py-24 lg:py-32 bg-brand-cream overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Info Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col"
          >
            <span className="text-brand-red font-black uppercase tracking-[0.4em] text-xs mb-6">Localisation</span>
            <h2 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black uppercase tracking-tighter leading-[0.85] text-brand-dark mb-8 sm:mb-10">
              Nous <br /><span className="text-brand-red">Trouver</span>
            </h2>
            
            <div className="space-y-6 sm:space-y-8 mb-10 sm:mb-12">
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 rounded-2xl bg-brand-red/10 flex items-center justify-center text-brand-red shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-black uppercase tracking-widest text-xs text-brand-red mb-2">Notre Adresse</h4>
                  <p className="text-lg sm:text-xl font-bold text-brand-dark leading-snug">
                    133 Rue du Maréchal Foch<br />
                    67380 Lingolsheim, France
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-12 h-12 rounded-2xl bg-brand-black/20 flex items-center justify-center text-brand-dark shrink-0">
                  <Bus size={24} />
                </div>
                <div>
                  <h4 className="font-black uppercase tracking-widest text-xs text-brand-dark/40 mb-2">Accès Transport</h4>
                  <p className="text-base sm:text-lg text-brand-dark/70">
                    Ligne 12 — Arrêt Croix <br />
                    Parking privé disponible sur place.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <motion.a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center justify-center gap-2 sm:gap-3 px-6 sm:px-8 md:px-10 py-3.5 sm:py-4 md:py-5 bg-brand-red text-white font-black uppercase tracking-widest text-[10px] sm:text-[11px] rounded-full shadow-xl transition-all duration-300 w-full sm:w-auto"
              >
                <Navigation size={16} />
                OBTENIR L'ITINÉRAIRE
              </motion.a>
              
              <motion.a
                href="https://maps.app.goo.gl/YourActualGoogleMapsShortLink" 
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05, backgroundColor: '#B32B2B' }}
                className="inline-flex items-center justify-center gap-2 sm:gap-3 px-6 sm:px-8 md:px-10 py-3.5 sm:py-4 md:py-5 bg-brand-black text-white font-black uppercase tracking-widest text-[10px] sm:text-[11px] rounded-full shadow-xl transition-all duration-300 w-full sm:w-auto"
              >
                <ExternalLink size={16} />
                VOIR SUR GOOGLE MAPS
              </motion.a>
            </div>
          </motion.div>

          {/* Map Side */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Decorative frame elements matching VisualStory style */}
            <div className="absolute -top-6 -left-6 w-24 h-24 bg-brand-gold rounded-full -z-10 opacity-50 blur-2xl"></div>
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-brand-red rounded-[60px] -z-10 opacity-10"></div>
            
            <div className="relative rounded-[40px] sm:rounded-[50px] md:rounded-[60px] overflow-hidden shadow-[0_30px_60px_rgba(0,0,0,0.12)] sm:shadow-[0_40px_80px_rgba(0,0,0,0.15)] border-4 sm:border-6 md:border-8 border-white bg-white aspect-square md:aspect-video lg:aspect-square">
              <iframe
                src={embedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="grayscale-[0.2] contrast-[1.1] hover:grayscale-0 transition-all duration-700"
              ></iframe>
            </div>
            
            {/* Aesthetic Badge Overlay */}
            <motion.div 
              animate={{ rotate: [0, 5, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-6 -left-6 bg-brand-dark text-white p-6 rounded-[30px] shadow-2xl z-20 hidden md:block"
            >
              <div className="text-center">
                <p className="text-[10px] font-black uppercase tracking-widest mb-1">Parking</p>
                <p className="text-xl font-black uppercase tracking-tighter text-brand-black">Privé</p>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 sm:h-12 md:h-16 bg-gradient-to-b from-transparent to-brand-cream/90"></div>
    </section>
  );
};

export default Location;
