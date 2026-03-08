import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import heroImage from "@/assets/hero-chip.jpg";

const HeroSection = () => {
  return (
    <header className="relative overflow-hidden border-b border-border">
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Fractal chip architecture visualization"
          className="h-full w-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background" />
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
          className="mb-10 text-lg font-medium text-primary md:text-xl"
        >
          The World's First Thrust-Aware EDA
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
        >
          <Link
            to="/regulus"
            className="group inline-flex items-center gap-2 rounded-full border-2 border-regulus-gold/40 bg-regulus-gold/5 px-8 py-3 font-semibold text-regulus-gold transition-all duration-300 hover:-translate-y-0.5 hover:border-regulus-gold hover:bg-regulus-gold hover:text-regulus-surface hover:shadow-lg hover:shadow-regulus-gold/20"
          >
            Explore Regulus Project
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </div>
    </header>
  );
};

export default HeroSection;
