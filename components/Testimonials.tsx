
import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const reviews = [
  {
    name: "Johanna",
    quote: "Très bon accueil, plats excellents et très bon rapport qualité prix. Une adresse incontournable à Lingolsheim.",
    role: "Livre d'Or (15/03/2024)",
    stars: 5
  },
  {
    name: "DHARIA",
    quote: "Fantastique. L'ambiance est chaleureuse et la nourriture est tout simplement divine.",
    role: "Livre d'Or (30/08/2023)",
    stars: 5
  },
  {
    name: "Klein Claudine",
    quote: "Très bonne pizzeria... personnel agréable, repas excellent, cadre soigné et propre. La terrasse est magnifique en été.",
    role: "Livre d'Or (09/05/2023)",
    stars: 5
  },
  {
    name: "JF Blanc",
    quote: "Des vraies pizzas... pâte de pizzaiolo... ingrédients frais.",
    role: "Livre d'Or (04/01/2022)",
    stars: 5
  },
  {
    name: "François Guyot",
    quote: "Bonnes pizzas bien garnies... belle terrasse.",
    role: "Livre d'Or (07/04/2022)",
    stars: 4
  },
  {
    name: "Marjolaine",
    quote: "Le risotto gambas et la salade chèvre chaud sont absolument délicieux. Un régal.",
    role: "Livre d'Or (13/10/2022)",
    stars: 5
  }
];

const ReviewCard: React.FC<{ review: typeof reviews[0] }> = ({ review }) => (
  <div className="flex-shrink-0 w-[280px] sm:w-[320px] md:w-[380px] lg:w-[420px] xl:w-[450px] mx-3 sm:mx-4 md:mx-6">
    <div className="bg-[#FFFDF9] text-brand-dark rounded-[28px] sm:rounded-[32px] md:rounded-[40px] p-5 sm:p-6 md:p-8 lg:p-10 xl:p-12 shadow-[0_20px_40px_rgba(0,0,0,0.15)] relative h-full flex flex-col border-b-4 border-brand-black border-t border-brand-red/5">
      <Quote className="absolute top-6 left-6 text-brand-red opacity-10" size={40} />
      
      <div className="flex gap-1 mb-6 text-brand-black relative z-10">
        {[...Array(5)].map((_, i) => (
          <Star key={i} fill={i < review.stars ? "currentColor" : "none"} size={16} />
        ))}
      </div>

      <p className="text-sm sm:text-base md:text-lg font-serif italic mb-5 sm:mb-6 md:mb-8 leading-relaxed relative z-10 text-brand-dark/90 flex-grow">
        "{review.quote}"
      </p>
      
      <div className="flex flex-col items-start relative z-10 pt-4 sm:pt-5 md:pt-6 border-t border-brand-red/5">
        <span className="text-base sm:text-lg font-black uppercase tracking-widest text-brand-red">
          {review.name}
        </span>
        <span className="text-[10px] opacity-40 uppercase mt-1 tracking-[0.2em] font-bold">
          {review.role}
        </span>
      </div>
    </div>
  </div>
);

const Testimonials: React.FC = () => {
  // Triple the reviews for a truly infinite feel
  const duplicatedReviews = [...reviews, ...reviews, ...reviews];

  return (
    <section id="reviews" className="py-16 sm:py-20 md:py-24 lg:py-32 bg-brand-red text-white overflow-hidden relative">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-1/4 h-full bg-black/5 pointer-events-none -skew-x-12 transform translate-x-32"></div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10 mb-16 sm:mb-20">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col items-center text-center"
        >
          <span className="text-brand-gold font-black uppercase tracking-[0.4em] text-xs mb-4">Paroles de Clients</span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black uppercase tracking-tighter leading-none mb-4">
            Livre <span className="text-brand-gold italic">d'Or</span>
          </h2>
          <p className="max-w-xl opacity-70 text-xs sm:text-sm md:text-base">
            Ils sont venus, ils ont goûté, ils ont adoré. Découvrez les témoignages de notre communauté.
          </p>
        </motion.div>
      </div>

      {/* Infinite Horizontal Marquee for Reviews */}
      <div className="flex w-full py-6 sm:py-8 md:py-10">
        <motion.div 
          className="flex"
          animate={{ x: [0, -4000] }}
          transition={{ 
            duration: 60, 
            repeat: Infinity, 
            ease: "linear"
          }}
          whileHover={{ animationPlayState: 'paused' }}
        >
          {duplicatedReviews.map((review, idx) => (
            <ReviewCard key={idx} review={review} />
          ))}
        </motion.div>
      </div>

      {/* Second Row (Moving Reverse) */}
      <div className="flex w-full py-6 sm:py-8 md:py-10 mt-[-15px] sm:mt-[-20px] md:mt-[-30px] lg:mt-[-40px]">
        <motion.div 
          className="flex"
          animate={{ x: [-4000, 0] }}
          transition={{ 
            duration: 70, 
            repeat: Infinity, 
            ease: "linear"
          }}
          whileHover={{ animationPlayState: 'paused' }}
        >
          {[...duplicatedReviews].reverse().map((review, idx) => (
            <ReviewCard key={`rev-${idx}`} review={review} />
          ))}
        </motion.div>
      </div>
      
      {/* Visual Accents */}
      <div className="absolute bottom-0 left-0 right-0 h-2 bg-brand-black/20"></div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 sm:h-14 md:h-20 bg-gradient-to-b from-transparent to-brand-cream/90"></div>
    </section>
  );
};

export default Testimonials;
