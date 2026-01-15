
import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChefHat } from 'lucide-react';

interface MenuModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const menuCategories = [
  {
    category: "Nos Pizzas Signatures",
    color: "text-brand-red",
    items: [
      { name: "La Royale", price: "22.50€", description: "Base crème, jambon blanc, burrata onctueuse et truffes fraîches râpées" },
      { name: "L'Indienne", price: "16.00€", description: "Base crème curry, poulet, oignons, poivrons, piment vert et ail persil" },
      { name: "La Burrata", price: "17.00€", description: "Base tomate, mozzarella, burrata fraîche, basilic et huile d'olive" },
      { name: "La Reine", price: "14.50€", description: "Base tomate, mozzarella, jambon blanc, champignons frais" },
      { name: "La Chorizo", price: "15.50€", description: "Base tomate, mozzarella, chorizo épicé, poivrons grillés" },
      { name: "Margherita Classique", price: "12.00€", description: "Base tomate, mozzarella di bufala, basilic frais, huile d'olive extra vierge" },
    ]
  },
  {
    category: "Antipasti & Salades",
    color: "text-brand-black",
    items: [
      { name: "Carpaccio de Bœuf", price: "18.50€", description: "Fines tranches de bœuf, roquette, parmesan, pignons de pin" },
      { name: "Burrata Crémeuse", price: "15.00€", description: "Burrata di Puglia, tomates confites, basilic frais, huile d'olive" },
      { name: "Bruschetta Tomate", price: "9.50€", description: "Pain grillé, tomates fraîches, ail, basilic, huile d'olive" },
      { name: "Salade César", price: "13.50€", description: "Romaine, poulet grillé, croûtons, parmesan, sauce César maison" },
      { name: "Salade Chèvre Chaud", price: "14.00€", description: "Mesclun, toast de chèvre chaud, miel, noix, tomates cerises" },
      { name: "Caprese Traditionnelle", price: "12.50€", description: "Mozzarella di bufala, tomates fraîches, basilic, huile d'olive" },
    ]
  },
  {
    category: "Plats & Pasta",
    color: "text-brand-dark",
    items: [
      { name: "Brodetto Asiatique", price: "25.50€", description: "Saumon et fruits de mer, lait de coco, curry, gingembre et soja" },
      { name: "Risotto Gambas", price: "22.00€", description: "Risotto crémeux, gambas poêlées, parmesan, herbes fraîches" },
      { name: "Tagliatelles Truffe", price: "24.00€", description: "Pâtes fraîches, crème de truffe, parmesan, truffe fraîche râpée" },
      { name: "Osso Buco", price: "26.50€", description: "Jarret de veau braisé, risotto milanais, gremolata" },
      { name: "Lasagnes Maison", price: "18.50€", description: "Feuilles fraîches, viande hachée, béchamel, parmesan" },
      { name: "Spaghetti Carbonara", price: "16.50€", description: "Pâtes al dente, œufs, pecorino, guanciale, poivre noir" },
    ]
  },
  {
    category: "Viandes & Poissons",
    color: "text-brand-red",
    items: [
      { name: "Entrecôte Grillée", price: "28.00€", description: "Viande de bœuf prime, frites maison, sauce au choix" },
      { name: "Poulet Parmigiana", price: "21.00€", description: "Blanc de poulet pané, sauce tomate, mozzarella, parmesan" },
      { name: "Saumon Teriyaki", price: "24.50€", description: "Filet de saumon grillé, sauce teriyaki, légumes asiatiques" },
      { name: "Côte de Porc", price: "19.50€", description: "Côte de porc grillée, purée de pommes de terre, légumes" },
    ]
  },
  {
    category: "Douceurs Maison",
    color: "text-brand-black",
    items: [
      { name: "Tiramisu Maison", price: "8.50€", description: "Crème mascarpone, biscuits imbibés de café, cacao" },
      { name: "Panna Cotta", price: "7.50€", description: "Crème vanille, coulis de fruits rouges" },
      { name: "Tarte Citron Meringuée", price: "8.00€", description: "Pâte sablée, crème citron, meringue italienne" },
      { name: "Profiteroles", price: "9.00€", description: "Choux garnis de glace vanille, sauce chocolat chaude" },
      { name: "Tarte aux Pommes", price: "7.00€", description: "Pommes caramélisées, chantilly maison" },
      { name: "Glace Artisanale", price: "6.50€", description: "Vanille bourbon, pistache, framboise, caramel sel" },
    ]
  },
  {
    category: "Boissons & Cocktails",
    color: "text-brand-dark",
    items: [
      { name: "Cocktail Spritz", price: "9.50€", description: "Prosecco, Aperol, eau pétillante" },
      { name: "Negroni Classique", price: "11.00€", description: "Gin, Campari, Vermouth rouge" },
      { name: "Vin Rouge Local", price: "6.50€/verre", description: "Côtes du Rhône, sélection de la maison" },
      { name: "Eau Minérale", price: "3.50€", description: "Evian ou Perrier, nature ou gazeuse" },
      { name: "Café Italien", price: "4.00€", description: "Expresso, Macchiato, Cappuccino" },
      { name: "Thé Infusé", price: "5.00€", description: "Sélection de thés bio, infusions maison" },
    ]
  }
];

const MenuModal: React.FC<MenuModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-brand-dark/80 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-4 sm:inset-8 md:inset-12 lg:inset-16 bg-brand-cream rounded-[40px] z-50 overflow-hidden shadow-2xl"
          >
            {/* Header */}
            <div className="sticky top-0 z-10 bg-brand-red px-6 sm:px-8 md:px-12 py-6 sm:py-8 flex justify-between items-center border-b-4 border-brand-gold">
              <div className="flex items-center gap-4">
                <ChefHat className="text-brand-black" size={32} />
                <div>
                  <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white uppercase tracking-tighter">Notre Carte</h2>
                  <p className="text-brand-black text-xs sm:text-sm font-bold uppercase tracking-widest mt-1">Chez Gopi</p>
                </div>
              </div>
              <motion.button
                onClick={onClose}
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-brand-black flex items-center justify-center text-brand-red"
              >
                <X size={24} strokeWidth={3} />
              </motion.button>
            </div>

            {/* Content */}
            <div className="overflow-y-auto h-[calc(100%-120px)] sm:h-[calc(100%-136px)] px-6 sm:px-8 md:px-12 py-8 sm:py-12">
              {menuCategories.map((category, idx) => (
                <motion.div
                  key={category.category}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1, duration: 0.5 }}
                  className="mb-12 sm:mb-16"
                >
                  <div className="flex items-center gap-4 mb-6 sm:mb-8">
                    <div className="h-1 w-12 sm:w-20 bg-brand-red/20"></div>
                    <h3 className={`text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tighter ${category.color}`}>
                      {category.category}
                    </h3>
                    <div className="h-1 flex-1 bg-brand-red/20"></div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
                    {category.items.map((item, itemIdx) => (
                      <motion.div
                        key={item.name}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.1 + itemIdx * 0.05, duration: 0.4 }}
                        className="bg-white rounded-[24px] sm:rounded-[32px] p-5 sm:p-6 md:p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-brand-red/5 hover:border-brand-black/30 group"
                      >
                        <div className="flex justify-between items-start mb-3 sm:mb-4">
                          <h4 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-brand-dark group-hover:text-brand-red transition-colors duration-300">
                            {item.name}
                          </h4>
                          <span className="text-xl sm:text-2xl font-black text-brand-black whitespace-nowrap ml-4">
                            {item.price}
                          </span>
                        </div>
                        <p className="text-sm sm:text-base text-brand-dark/70 leading-relaxed">
                          {item.description}
                        </p>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              ))}

              {/* Footer Note */}
              <div className="mt-12 sm:mt-16 p-6 sm:p-8 bg-brand-black/10 rounded-[32px] border-2 border-brand-black/30">
                <p className="text-center text-sm sm:text-base text-brand-dark font-bold">
                  <span className="text-brand-red font-black">⚠ Note:</span> Tickets restaurants et chèques vacances acceptés • 
                  Tous nos plats sont préparés sur place avec des ingrédients frais
                </p>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default MenuModal;
