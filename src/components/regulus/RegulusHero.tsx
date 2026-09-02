import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const RegulusHero = () => {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center text-center">
      {/* Glass card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="glass-panel relative overflow-hidden px-10 py-16 md:px-20"
      >
        {/* Scan line animation */}
        <div
          className="pointer-events-none absolute left-[-100%] top-0 h-full w-1/2"
          style={{
            background: "linear-gradient(90deg, transparent, hsl(51 100% 50% / 0.06), transparent)",
            animation: "scanHero 4s linear infinite",
          }}
        />

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="gold-gradient-text mb-4 font-orbitron text-[12vw] font-black leading-none tracking-[0.25em] drop-shadow-[0_0_30px_rgba(255,215,0,0.4)] md:text-[10vw]"
        >
          REGULUS
          <span className="sr-only">: Solid-State Vacuum Thrusters</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mb-2 font-share-tech text-[3vw] uppercase tracking-[0.3em] text-regulus-copper-trace md:text-[1.6vw]"
        >
          Propellant is Obsolete.
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mb-10 text-[2.5vw] tracking-widest text-regulus-text-dim md:text-[1vw]"
        >
          Solid-state vacuum architecture. Geometry becomes force. Force becomes everything.
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="flex flex-col items-center justify-center gap-4 md:flex-row md:gap-6"
        >
          <a
            href="#calculator"
            className="inline-block border border-regulus-gold-dim bg-regulus-gold/5 px-10 py-4 font-orbitron text-sm font-bold uppercase tracking-[0.15em] text-regulus-gold transition-all duration-300 hover:-translate-y-0.5 hover:bg-regulus-gold hover:text-regulus-surface hover:shadow-[0_0_25px_rgba(255,215,0,0.3)]"
          >
            Estimate Output
          </a>
          <a
            href="#causality"
            className="inline-block border border-regulus-gold-dim bg-regulus-gold/5 px-10 py-4 font-orbitron text-sm font-bold uppercase tracking-[0.15em] text-regulus-gold transition-all duration-300 hover:-translate-y-0.5 hover:bg-regulus-gold hover:text-regulus-surface hover:shadow-[0_0_25px_rgba(255,215,0,0.3)]"
          >
            Three Outputs
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default RegulusHero;
