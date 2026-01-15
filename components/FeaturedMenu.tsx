import React from "react";
import { motion } from "framer-motion";

const favorites = [
  {
    id: 1,
    name: "La Royale",
    price: "22.50€",
    description:
      "Base crème, jambon blanc, burrata onctueuse et truffes fraîches râpées.",
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 2,
    name: "L'Indienne",
    price: "16.00€",
    description:
      "Base crème curry, poulet, oignons, poivrons, piment vert et ail persil.",
    image:
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 3,
    name: "Brodetto Asiatique",
    price: "25.50€",
    description:
      "Saumon et fruits de mer, lait de coco, curry, gingembre et soja.",
    image:
      "https://images.unsplash.com/photo-1548943487-a2e4e43b4853?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 4,
    name: "La Burrata",
    price: "17.00€",
    description:
      "Base tomate, mozzarella, burrata fraîche, basilic et huile d'olive.",
    image:
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=800&auto=format&fit=crop",
  },
];

const FeaturedMenu: React.FC = () => {
  return (
    <section
      id="menu"
      className="relative -mt-4 sm:-mt-6 md:-mt-8 pt-4 sm:pt-6 md:pt-8 lg:pt-10 pb-16 sm:pb-20 md:pb-24 lg:pb-28 bg-brand-cream overflow-hidden"
    >
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-8 sm:mb-10 md:mb-12 lg:mb-16 gap-6 sm:gap-8">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-[11vw] sm:text-[10vw] md:text-[8vw] lg:text-[6vw] xl:text-[5.5vw] font-black text-brand-red leading-none uppercase tracking-tighter">
              Suggestions <br /> du Chef
            </h2>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 md:gap-8">
          {favorites.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{
                duration: 0.8,
                delay: index * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group relative bg-white rounded-[32px] sm:rounded-[40px] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-700 hover:-translate-y-4 border border-brand-red/5 cursor-pointer"
            >
              {/* ELEGANT FILL OVERLAY - Speed reduced further to 1600ms for ultimate premium feel */}
              <div className="absolute inset-0 bg-brand-red translate-y-full group-hover:translate-y-0 transition-transform duration-[1600ms] ease-[cubic-bezier(0.16,1,0.3,1)] z-0"></div>

              <div className="relative z-10 flex flex-col h-full">
                <div className="h-[240px] sm:h-[260px] md:h-[280px] overflow-hidden relative">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-[1500ms] group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-brand-red/20 opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
                </div>

                <div className="p-5 sm:p-6 md:p-8 flex flex-col min-h-[240px] sm:min-h-[260px] md:min-h-[280px] lg:min-h-[300px] justify-between relative">
                  <div className="transition-transform duration-[1000ms] group-hover:-translate-y-1">
                    <h3 className="text-xl sm:text-2xl font-black text-brand-red uppercase leading-none tracking-tighter mb-3 sm:mb-4 transition-colors duration-700 group-hover:text-white">
                      {item.name}
                    </h3>
                    <p className="text-brand-dark opacity-70 mb-4 sm:mb-6 text-sm transition-colors duration-700 group-hover:text-white/80 group-hover:opacity-100">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-4 sm:pt-6 border-t border-brand-red/5 transition-all duration-1000 group-hover:border-white/20 group-hover:translate-y-[-4px]">
                    <span className="text-lg sm:text-xl font-black text-brand-dark transition-colors duration-700 group-hover:text-brand-black">
                      {item.price}
                    </span>
                    <button className="px-4 sm:px-6 py-2.5 sm:py-3 bg-brand-black text-white font-black uppercase text-[9px] sm:text-[10px] tracking-widest rounded-full transition-all duration-700 group-hover:bg-brand-red group-hover:text-white hover:scale-105 active:scale-95 shadow-md">
                      DETAILS
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 sm:h-12 md:h-16 bg-gradient-to-b from-transparent to-brand-cream/90"></div>
    </section>
  );
};

export default FeaturedMenu;
