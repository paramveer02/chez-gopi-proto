import React, { useState, useEffect } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
} from "framer-motion";
import MenuModal from "./MenuModal";
import BookingModal from "./BookingModal";

const Hero: React.FC = () => {
  const { scrollY } = useScroll();

  // Modal states
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  // Hide/show navbar when modals open
  useEffect(() => {
    const navbar = document.querySelector("nav")?.parentElement;
    if (navbar) {
      if (isMenuOpen || isBookingOpen) {
        navbar.style.transform = "translateY(-100%)";
        navbar.style.transition = "transform 0.3s ease-in-out";
      } else {
        navbar.style.transform = "translateY(0)";
      }
    }
  }, [isMenuOpen, isBookingOpen]);

  // Mouse tracking for 3D parallax effect
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Spring physics for smooth, natural movement
  const springConfig = { damping: 25, stiffness: 150 };
  const rotateX = useSpring(
    useTransform(mouseY, [-0.5, 0.5], [8, -8]),
    springConfig
  );
  const rotateY = useSpring(
    useTransform(mouseX, [-0.5, 0.5], [-8, 8]),
    springConfig
  );
  const translateX = useSpring(
    useTransform(mouseX, [-0.5, 0.5], [-20, 20]),
    springConfig
  );
  const translateY = useSpring(
    useTransform(mouseY, [-0.5, 0.5], [-20, 20]),
    springConfig
  );

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const x = e.clientX / innerWidth - 0.5;
      const y = e.clientY / innerHeight - 0.5;
      mouseX.set(x);
      mouseY.set(y);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  const bgTextX1 = useTransform(scrollY, [0, 1000], [0, -300]);
  const bgTextX2 = useTransform(scrollY, [0, 1000], [-300, 0]);
  const titleY = useTransform(scrollY, [0, 1000], [0, 200]);
  const sticker1Y = useTransform(scrollY, [0, 1000], [0, -350]);
  const sticker2Y = useTransform(scrollY, [0, 1000], [0, -250]);
  const sticker3Y = useTransform(scrollY, [0, 1000], [0, -500]);

  const marqueeLine = "PIZZERIA CHEZ GOPI — LINGOLSHEIM — ";

  const ButtonWithFill: React.FC<{
    children: React.ReactNode;
    bgColor: string;
    fillBgColor: string;
    textColor: string;
    hoverTextColor: string;
    onClick?: () => void;
  }> = ({
    children,
    bgColor,
    fillBgColor,
    textColor,
    hoverTextColor,
    onClick,
  }) => (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.05, y: -4 }}
      whileTap={{ scale: 0.98 }}
      className={`relative overflow-hidden w-full sm:w-auto px-10 sm:px-12 md:px-14 py-5 sm:py-6 md:py-7 ${bgColor} ${textColor} font-black uppercase tracking-widest text-[12px] sm:text-[12px] md:text-[13px] rounded-full shadow-[0_20px_50px_rgba(0,0,0,0.25)] border border-white/20 ring-1 ring-white/10 backdrop-blur-sm transition-all duration-300 group cursor-pointer hover:shadow-[0_30px_70px_rgba(0,0,0,0.35)]`}
    >
      <span
        className={`relative z-10 transition-colors duration-500 ${hoverTextColor}`}
      >
        {children}
      </span>
      <div
        className={`absolute inset-0 ${fillBgColor} translate-y-full group-hover:translate-y-0 transition-transform duration-[800ms] ease-[cubic-bezier(0.16,1,0.3,1)] z-0`}
      ></div>
    </motion.button>
  );

  return (
    <section className="relative min-h-[100vh] w-full flex flex-col items-center justify-center overflow-hidden bg-brand-cream select-none pt-24 sm:pt-28 md:pt-32">
      <div className="absolute inset-0 flex flex-col justify-center pointer-events-none z-0">
        <motion.div style={{ x: bgTextX1 }} className="whitespace-nowrap flex">
          <motion.div
            animate={{ x: [0, -1200] }}
            transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
            className="flex"
          >
            {[...Array(6)].map((_, i) => (
              <span
                key={i}
                className="text-[7vw] sm:text-[6vw] md:text-[5vw] lg:text-[4.5vw] font-black uppercase tracking-tighter text-brand-red/[1.35] leading-none px-8"
                style={{ WebkitTextStroke: "1.5px rgba(179, 43, 43, 0.2)" }}
              >
                {marqueeLine}
              </span>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          style={{ x: bgTextX2 }}
          className="whitespace-nowrap flex -mt-2"
        >
          <motion.div
            animate={{ x: [-1200, 0] }}
            transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
            className="flex"
          >
            {[...Array(6)].map((_, i) => (
              <span
                key={i}
                className="text-[7vw] sm:text-[6vw] md:text-[5vw] lg:text-[4.5vw] font-black uppercase tracking-tighter text-brand-gold/[1.32] italic leading-none px-8"
                style={{ WebkitTextStroke: "1.5px rgba(248, 197, 69, 0.18)" }}
              >
                {marqueeLine}
              </span>
            ))}
          </motion.div>
        </motion.div>
      </div>

      <div className="relative z-10 w-full max-w-7xl px-4 sm:px-6 flex flex-col items-center justify-center min-h-[55vh] sm:min-h-[60vh]">
        {/* 3D Pizza Image with Mouse-Tracking Parallax */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className="absolute inset-x-0 top-24 sm:top-28 md:top-32 bottom-0 flex items-center justify-center z-30 pointer-events-none"
          style={{
            perspective: "1200px",
          }}
        >
          <motion.div
            style={{
              rotateX,
              rotateY,
              x: translateX,
              y: translateY,
              transformStyle: "preserve-3d",
            }}
            className="relative"
          >
            <motion.img
              src="/hero-img.png"
              alt="Pizza"
              className="w-[640px] sm:w-[820px] md:w-[980px] lg:w-[1500px] xl:w-[4600px] h-auto drop-shadow-[0_35px_70px_rgba(179,43,43,0.4)]"
              style={{
                transform: "translateZ(50px)",
                filter: "drop-shadow(0 40px 80px rgba(179, 43, 43, 0.3))",
              }}
            />
          </motion.div>
        </motion.div>

        <motion.div
          style={{ y: titleY }}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-center z-40 relative hidden"
        >
          <h1 className="text-[14vw] sm:text-[13vw] md:text-[11vw] lg:text-[9vw] xl:text-[7.5vw] font-black uppercase leading-[0.8] text-brand-dark tracking-tighter pointer-events-none drop-shadow-sm">
            Chez <span className="text-brand-red">Gopi</span>
          </h1>
        </motion.div>
      </div>

      <div className="relative z-30 flex flex-col items-stretch sm:flex-row sm:items-center justify-center gap-3 sm:gap-4 md:gap-6 lg:gap-8 px-4 sm:px-6 w-full max-w-5xl mt-6 sm:mt-8 md:mt-12 lg:mt-16">
        <ButtonWithFill
          bgColor="bg-gradient-to-r from-brand-red to-brand-red/80"
          fillBgColor="bg-gradient-to-r from-brand-black to-brand-black/80"
          textColor="text-white"
          hoverTextColor="group-hover:text-white"
          onClick={() => setIsMenuOpen(true)}
        >
          VOIR LA CARTE
        </ButtonWithFill>

        <ButtonWithFill
          bgColor="bg-gradient-to-r from-brand-black to-brand-black/80"
          fillBgColor="bg-gradient-to-r from-brand-red to-brand-red/80"
          textColor="text-white"
          hoverTextColor="group-hover:text-white"
          onClick={() => setIsBookingOpen(true)}
        >
          RESERVER UNE TABLE
        </ButtonWithFill>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-brand-cream to-transparent z-20 pointer-events-none"></div>

      {/* Modals */}
      <MenuModal isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
      />
    </section>
  );
};

export default Hero;
