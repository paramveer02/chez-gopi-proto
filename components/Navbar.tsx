import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Carte & Pizzas', href: '#menu' },
    { name: 'La Terrasse', href: '#about' },
    { name: "Livre d'Or", href: '#reviews' },
    { name: 'Réservation', href: '#contact' },
  ];

  return (
    <div className="fixed top-0 left-0 right-0 z-50">
      {/* Main Navbar Header */}
      <nav className="bg-[#FDFBF7] h-16 sm:h-20 border-b border-black/5 shadow-sm relative z-50">
        <div className="container mx-auto px-4 sm:px-6 md:px-12 flex justify-between items-center h-full">
          {/* Logo */}
          <a href="#" className="flex flex-col">
            <span className="text-xl sm:text-2xl md:text-3xl font-black tracking-tighter uppercase text-red-600 leading-none">
              Chez Gopi
            </span>
            <span className="text-[8px] sm:text-[10px] font-bold text-black uppercase tracking-[0.3em] mt-1">
              Pizzéria Artisanale
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="flex items-center gap-3 sm:gap-4 md:gap-6 lg:gap-12">
            <div className="hidden lg:flex items-center gap-6 lg:gap-10">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  className="relative text-sm font-bold text-black hover:text-red-600 transition-colors duration-300 uppercase tracking-widest after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-red-600 after:transition-all after:duration-300 hover:after:w-full"
                >
                  {link.name}
                </a>
              ))}
            </div>

            {/* Desktop Reservation Button */}
            <div className="hidden md:block">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-3 bg-red-600 text-white rounded-full font-black uppercase text-xs tracking-widest hover:bg-black transition-colors duration-300 shadow-lg"
              >
                RESERVER
              </motion.button>
            </div>

            {/* Mobile Menu Toggle Button */}
            <button 
              className="lg:hidden text-red-600 p-2 -mr-2 z-50"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={28} strokeWidth={2.5} /> : <Menu size={28} strokeWidth={2.5} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            // FIX: Added 'bg-[#FDFBF7]' (Cream) and 'bg-white' to ensure it is SOLID and not transparent
            className="fixed inset-0 z-40 lg:hidden bg-[#FDFBF7] bg-white h-screen flex flex-col pt-24 pb-10 px-6"
          >
            {/* Navigation Links List */}
            <nav className="flex-1 flex flex-col items-center justify-center space-y-8">
              {navLinks.map((link, index) => (
                <motion.a 
                  key={link.name} 
                  href={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => setIsMobileMenuOpen(false)}
                  // Styling the links to be big, bold and readable against the white background
                  className="text-3xl font-black text-black hover:text-red-600 uppercase tracking-tighter transition-colors"
                >
                  {link.name}
                </motion.a>
              ))}
            </nav>
            
            {/* Mobile Contact Button */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
              className="flex justify-center pb-8"
            >
              <button 
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  window.location.href = 'tel:0388779100';
                }}
                className="w-full max-w-xs py-4 bg-red-600 text-white rounded-full font-black uppercase text-xl shadow-xl active:scale-95 transition-transform"
              >
                CONTACT
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Navbar;