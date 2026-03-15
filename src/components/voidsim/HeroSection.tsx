import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import heroImage from "@/assets/hero-chip.jpg";

const HeroSection = () => {
  return (
    <header className="relative overflow-hidden border-b border-border">
      {/* Background image with dark overlay */}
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
          className="mb-4 text-lg font-medium text-accent md:text-xl"
        >
          The World's First Thrust-Aware EDA
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mb-10 text-sm text-muted-foreground md:text-base"
        >
          58,700+ LOC · 172 tests · 35 modules · 13 generators · Zero mock data · Dual output
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
        >
          <Link
            to="/regulus"
            className="group inline-flex items-center gap-2 rounded-full border-2 border-accent/40 bg-accent/5 px-8 py-3 font-semibold text-accent transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:bg-accent hover:text-accent-foreground hover:shadow-lg hover:shadow-accent/20"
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
