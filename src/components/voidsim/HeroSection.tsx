import { motion } from "framer-motion";
import heroImage from "@/assets/hero-chip.jpg";

const HeroSection = () => {
  return (
    <header className="relative overflow-hidden border-b border-border">
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Fractal chip architecture visualization"
          className="h-full w-full object-cover opacity-15"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background/80 to-background" />
      </div>

      <div className="relative mx-auto max-w-5xl px-5 py-24 text-center md:py-32">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="gradient-text mb-6 text-5xl font-bold tracking-tight md:text-7xl"
        >
          VoidSim
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="text-lg font-medium text-accent md:text-xl"
        >
          The World's First Thrust-Aware EDA
        </motion.p>
      </div>
    </header>
  );
};

export default HeroSection;
