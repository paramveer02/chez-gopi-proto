import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

const VisualStory: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 95,
    damping: 26,
    mass: 0.7,
  });

  // Image movement transforms - sliding smoothly to edges for better text visibility
  const img1X = useTransform(smoothProgress, [0, 0.7], ["0%", "-175%"]);
  const img1Y = useTransform(smoothProgress, [0, 0.7], ["0%", "-110%"]);

  const img2X = useTransform(smoothProgress, [0, 0.7], ["0%", "175%"]);
  const img2Y = useTransform(smoothProgress, [0, 0.7], ["0%", "-105%"]);

  const img4X = useTransform(smoothProgress, [0, 0.7], ["0%", "190%"]);
  const img4Y = useTransform(smoothProgress, [0, 0.7], ["0%", "125%"]);

  const img5X = useTransform(smoothProgress, [0, 0.7], ["0%", "-200%"]);
  const img5Y = useTransform(smoothProgress, [0, 0.7], ["0%", "55%"]);

  const img6X = useTransform(smoothProgress, [0, 0.7], ["0%", "200%"]);
  const img6Y = useTransform(smoothProgress, [0, 0.7], ["0%", "55%"]);

  const imgScale = useTransform(smoothProgress, [0, 0.75], [1, 0.78]);
  const textOpacity = useTransform(smoothProgress, [0.18, 0.62], [0, 1]);
  const textScale = useTransform(smoothProgress, [0.18, 0.62], [0.92, 1]);

  return (
    <section
      ref={containerRef}
      id="about"
      className="relative h-[220vh] sm:h-[240vh] md:h-[260vh] bg-brand-cream"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(179,43,43,0.06),_transparent_55%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,_rgba(248,197,69,0.08),_transparent_60%)]"></div>
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
        {/* REVEALED TEXT CONTENT (Middle Layer) */}
        <motion.div
          style={{ opacity: textOpacity, scale: textScale }}
          className="z-30 max-w-4xl px-6 text-center"
        >
          <div className="bg-gradient-to-br from-brand-red via-brand-red/95 to-brand-red/80 p-8 sm:p-12 md:p-16 lg:p-20 rounded-[40px] sm:rounded-[50px] md:rounded-[60px] text-white shadow-[0_30px_80px_rgba(179,43,43,0.35)] ring-1 ring-white/20 relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.22),_transparent_55%)] opacity-80"></div>
            <div className="relative z-10">
              <h4 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black uppercase tracking-tighter mb-6 sm:mb-8 leading-none">
                L'Art de la Pizza <br /> & du Fait Maison.
              </h4>
              <p className="text-base sm:text-lg md:text-xl opacity-90 leading-relaxed max-w-2xl mx-auto">
                Chez Gopi, chaque pizza est une œuvre d'art. Notre pizzaiolo
                prépare une pâte maison chaque jour pour vous offrir le goût
                authentique de l'Italie à Lingolsheim.
              </p>
            </div>
          </div>
        </motion.div>

        {/* OVERLAYING IMAGES (Top Layer - Sliding to Edges) */}

        {/* Image 1: Top Left */}
        <motion.div
          style={{ x: img1X, y: img1Y, scale: imgScale }}
          className="absolute w-[40vw] sm:w-[35vw] md:w-[30vw] lg:w-[25vw] xl:w-[22vw] max-w-[400px] aspect-video rounded-[30px] sm:rounded-[40px] overflow-hidden shadow-2xl z-10 -translate-x-12 -translate-y-20"
        >
          <img
            src="https://images.unsplash.com/photo-1551183053-bf91a1d81141?q=80&w=800&auto=format&fit=crop"
            alt="Ingrédients Frais"
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Image 2: Top Right */}
        <motion.div
          style={{ x: img2X, y: img2Y, scale: imgScale }}
          className="absolute w-[45vw] sm:w-[40vw] md:w-[32vw] lg:w-[28vw] xl:w-[25vw] max-w-[450px] aspect-[4/3] rounded-[40px] sm:rounded-[50px] md:rounded-[60px] overflow-hidden shadow-2xl z-10 translate-x-32 -translate-y-20"
        >
          <img
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=800&auto=format&fit=crop"
            alt="Intérieur Restaurant"
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Image 4: Bottom Right */}
        <motion.div
          style={{ x: img4X, y: img4Y, scale: imgScale }}
          className="absolute w-[40vw] sm:w-[35vw] md:w-[28vw] lg:w-[24vw] xl:w-[21vw] max-w-[400px] aspect-video rounded-[25px] sm:rounded-[30px] overflow-hidden shadow-2xl z-10 translate-x-28 translate-y-16"
        >
          <img
            src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=800&auto=format&fit=crop"
            alt="Cocktails"
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Image 5: Mid Left */}
        <motion.div
          style={{ x: img5X, y: img5Y, scale: imgScale }}
          className="absolute w-[36vw] sm:w-[32vw] md:w-[26vw] lg:w-[22vw] xl:w-[20vw] max-w-[360px] aspect-[3/2] rounded-[28px] sm:rounded-[36px] overflow-hidden shadow-2xl z-10 -translate-x-20 translate-y-10"
        >
          <img
            src="https://images.unsplash.com/photo-1498654896293-37aacf113fd9?q=80&w=800&auto=format&fit=crop"
            alt="Terrasse"
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Image 6: Mid Right */}
        <motion.div
          style={{ x: img6X, y: img6Y, scale: imgScale }}
          className="absolute w-[34vw] sm:w-[30vw] md:w-[24vw] lg:w-[20vw] xl:w-[18vw] max-w-[330px] aspect-[4/3] rounded-[28px] sm:rounded-[36px] overflow-hidden shadow-2xl z-10 translate-x-22 -translate-y-6"
        >
          <img
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=800&auto=format&fit=crop"
            alt="Plats a partager"
            className="w-full h-full object-cover"
          />
        </motion.div>
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 sm:h-14 md:h-20 bg-gradient-to-b from-transparent to-brand-red/10"></div>
    </section>
  );
};

export default VisualStory;
