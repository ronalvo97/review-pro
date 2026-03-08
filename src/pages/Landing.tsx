import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-chip.jpg";

const Landing = () => {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-regulus-surface">
      {/* Background */}
      <div className="absolute inset-0 opacity-10">
        <img src={heroImage} alt="" className="h-full w-full object-cover" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-regulus-surface via-transparent to-regulus-surface" />

      <div className="relative z-10 mx-auto max-w-4xl px-5 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-4 font-share-tech text-sm uppercase tracking-[0.3em] text-regulus-copper-trace"
        >
          Kunstrike Void
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="gold-gradient-text mb-6 font-orbitron text-4xl font-black tracking-wider md:text-6xl"
        >
          Propulsion Through Geometry
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mx-auto mb-16 max-w-xl font-share-tech text-sm leading-relaxed text-regulus-text-dim"
        >
          From station-keeping to interstellar. Solid-state vacuum thruster architecture
          and thrust-aware electronic design automation.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="flex flex-col items-center gap-6 md:flex-row md:justify-center md:gap-8"
        >
          <Link
            to="/regulus"
            className="group relative overflow-hidden border border-regulus-gold-dim bg-regulus-gold/5 px-12 py-5 font-orbitron text-sm font-bold uppercase tracking-[0.15em] text-regulus-gold transition-all duration-300 hover:-translate-y-1 hover:bg-regulus-gold hover:text-regulus-surface hover:shadow-[0_0_30px_rgba(255,215,0,0.3)]"
          >
            <span className="relative z-10">Regulus — Thrusters</span>
          </Link>

          <Link
            to="/voidsim"
            className="group relative overflow-hidden border border-primary/40 bg-primary/5 px-12 py-5 font-orbitron text-sm font-bold uppercase tracking-[0.15em] text-primary transition-all duration-300 hover:-translate-y-1 hover:bg-primary hover:text-primary-foreground hover:shadow-[0_0_30px_rgba(30,144,255,0.3)]"
          >
            <span className="relative z-10">VoidSim — EDA</span>
          </Link>
        </motion.div>
      </div>

      {/* Bottom tagline */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 font-share-tech text-xs tracking-[0.15em] text-regulus-text-dim/50"
      >
        © 2026 Kunstrike Holdings
      </motion.div>
    </div>
  );
};

export default Landing;
