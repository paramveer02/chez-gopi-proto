
import React from 'react';
import { motion } from 'framer-motion';

const categories = [
  { name: 'Pizzas Artisanales', color: 'bg-brand-red', img: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=800&auto=format&fit=crop' },
  { name: 'Antipasti & Salades', color: 'bg-brand-gold', img: 'https://images.unsplash.com/photo-1541529086526-db283c563270?q=80&w=800&auto=format&fit=crop' },
  { name: 'Viandes & Poissons', color: 'bg-brand-dark', img: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800&auto=format&fit=crop' },
  { name: 'Douceurs Maison', color: 'bg-brand-cream', img: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?q=80&w=800&auto=format&fit=crop' },
];

const CategoryShowcase: React.FC = () => {
  return (
    <section className="relative py-16 sm:py-20 md:py-24 lg:py-32 bg-brand-dark text-white overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6">
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black uppercase text-center mb-16 sm:mb-20 tracking-tighter"
        >
          Nos <span className="text-brand-gold italic">Saveurs</span> Artisanales
        </motion.h2>

        <div className="flex flex-col md:flex-row gap-4 min-h-[600px] sm:min-h-[700px] md:min-h-[500px]">
          {categories.map((cat, idx) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.8 }}
              className="relative flex-1 group overflow-hidden rounded-3xl cursor-pointer"
            >
              <div className={`absolute inset-0 ${cat.color} opacity-20 group-hover:opacity-10 transition-opacity duration-500`}></div>
              <img 
                src={cat.img} 
                alt={cat.name} 
                className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-transparent to-transparent opacity-80"></div>
              
              <div className="absolute inset-0 flex items-center justify-center p-6 text-center">
                <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tighter transition-all duration-500 group-hover:scale-110 group-hover:-rotate-1">
                  {cat.name}
                </h3>
              </div>

              {/* <div className="absolute bottom-8 left-0 right-0 flex justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-4 group-hover:translate-y-0">
                <span className="text-xs font-bold uppercase tracking-widest text-brand-black bg-brand-dark/90 px-6 py-3 rounded-full border border-brand-black/30">
                  Découvrir
                </span>
              </div> */}
            </motion.div>
          ))}
        </div>
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 sm:h-14 md:h-20 bg-gradient-to-b from-transparent to-brand-cream/90"></div>
    </section>
  );
};

export default CategoryShowcase;
