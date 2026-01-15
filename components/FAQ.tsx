
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

const faqItems = [
  {
    q: "Êtes-vous ouverts le Dimanche ?",
    a: "Non, notre établissement est fermé le dimanche. Nous vous accueillons du lundi au vendredi midi et soir (sauf lundi soir), ainsi que le samedi soir."
  },
  {
    q: "Proposez-vous un parking privé ?",
    a: "Oui, Chez Gopi dispose d'un parking privé réservé à notre clientèle directement sur place, incluant une place accessible PMR."
  },
  {
    q: "Peut-on privatiser la terrasse pour un événement ?",
    a: "Tout à fait ! Notre terrasse fleurie de ~100 couverts peut être privatisée pour des anniversaires, mariages ou repas d'entreprise. Nous proposons également des menus personnalisés pour les groupes."
  },
  {
    q: "Acceptez-vous les titres restaurant ?",
    a: "Oui, nous acceptons les Tickets Restaurants ainsi que les Chèques Vacances pour le règlement de vos repas sur place ou à emporter."
  }
];

const FAQItem: React.FC<{ item: typeof faqItems[0], isOpen: boolean, onClick: () => void }> = ({ item, isOpen, onClick }) => {
  return (
    <motion.div 
      whileHover={{ scale: isOpen ? 1 : 1.01, x: isOpen ? 0 : 4 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className={`mb-6 rounded-[32px] overflow-hidden transition-all duration-500 border border-transparent ${isOpen ? 'bg-white shadow-xl translate-x-2 border-brand-red/10' : 'bg-brand-red/[0.03] hover:bg-white hover:shadow-lg hover:border-brand-red/10'}`}
    >
      <button 
        onClick={onClick}
        className="w-full flex justify-between items-center py-5 sm:py-6 md:py-8 px-5 sm:px-6 md:px-8 text-left group"
      >
        <span className={`text-base sm:text-lg md:text-xl font-black uppercase tracking-tight transition-all duration-300 pr-4 ${isOpen ? 'text-brand-red' : 'text-brand-dark'}`}>
          {item.q}
        </span>
        <div className={`p-3 rounded-full transition-all duration-500 ${isOpen ? 'bg-brand-red text-white rotate-180' : 'bg-white text-brand-red shadow-sm'}`}>
          {isOpen ? <Minus size={18} /> : <Plus size={18} />}
        </div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="pb-5 sm:pb-6 md:pb-8 px-5 sm:px-6 md:px-8 pr-8 sm:pr-10 md:pr-12 text-brand-dark opacity-70 text-sm sm:text-base leading-relaxed border-t border-brand-red/5 mt-2 pt-4 sm:pt-5 md:pt-6">
              {item.a}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-16 sm:py-20 md:py-24 lg:py-32 bg-brand-cream">
      <div className="container mx-auto px-4 sm:px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="text-brand-red font-black uppercase tracking-[0.4em] text-[10px] mb-4 block">Votre Expérience</span>
          <h2 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black uppercase tracking-tighter text-brand-red leading-none">FA<span className="text-brand-dark italic">Qs</span></h2>
        </motion.div>

        <div className="flex flex-col">
          {faqItems.map((item, idx) => (
            <FAQItem 
              key={idx} 
              item={item} 
              isOpen={openIndex === idx} 
              onClick={() => setOpenIndex(openIndex === idx ? null : idx)} 
            />
          ))}
        </div>
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 sm:h-12 md:h-16 bg-gradient-to-b from-transparent to-brand-cream/90"></div>
    </section>
  );
};

export default FAQ;
