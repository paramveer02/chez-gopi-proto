
import React from 'react';
import { motion } from 'framer-motion';

interface MarqueeProps {
  text: string;
}

const Marquee: React.FC<MarqueeProps> = ({ text }) => {
  return (
    <div className="bg-brand-red py-12 sm:py-16 md:py-20 lg:py-24 overflow-hidden relative group cursor-pointer border-y border-white/10">
      <motion.div 
        className="flex whitespace-nowrap"
        animate={{ x: [0, -2000] }}
        transition={{ 
          duration: 30, 
          repeat: Infinity, 
          ease: "linear",
          repeatType: "loop"
        }}
        whileHover={{ animationPlayState: 'paused' }}
      >
        {[...Array(12)].map((_, i) => (
          <span 
            key={i} 
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-[10rem] font-black text-white uppercase tracking-tighter mr-12 sm:mr-16 transition-all duration-700 group-hover:text-brand-gold group-hover:scale-110 leading-none"
          >
            {text}
          </span>
        ))}
      </motion.div>
      
      {/* Visual Accents */}
      <div className="absolute top-4 left-0 w-full h-[2px] bg-brand-gold/20 scale-x-0 group-hover:scale-x-100 transition-transform duration-1000 origin-left"></div>
      <div className="absolute bottom-4 left-0 w-full h-[2px] bg-brand-gold/20 scale-x-0 group-hover:scale-x-100 transition-transform duration-1000 origin-right"></div>
    </div>
  );
};

export default Marquee;
