import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Terminal } from "lucide-react";

const NarrativeBridge = () => {
  return (
    <section className="relative z-10 overflow-hidden border-y border-regulus-gold/20 bg-gradient-to-b from-[rgba(10,10,10,0.6)] via-[rgba(15,18,25,0.8)] to-[rgba(10,10,10,0.6)]">
      {/* Scan line decoration */}
      <div className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(255,215,0,0.015)_2px,rgba(255,215,0,0.015)_4px)]" />

      <div className="relative mx-auto max-w-4xl px-5 py-20 md:py-28">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          {/* Eyebrow */}
          <div className="mb-6 inline-flex items-center gap-2 border border-regulus-gold/20 bg-regulus-gold/5 px-4 py-1.5">
            <Terminal className="h-3.5 w-3.5 text-regulus-gold" />
            <span className="font-share-tech text-[0.65rem] uppercase tracking-[0.2em] text-regulus-gold">
              Proof of Simulation
            </span>
          </div>

          {/* Headline */}
          <h2 className="mb-5 font-orbitron text-2xl font-bold leading-tight tracking-[0.08em] text-regulus-text md:text-4xl">
            THE CHIP IS THE CLAIM.
            <br />
            <span className="text-regulus-gold">VOIDSIM IS THE PROOF.</span>
          </h2>

          {/* Body */}
          <p className="mx-auto mb-10 max-w-2xl font-share-tech text-sm leading-relaxed text-regulus-text-dim md:text-base">
            Every specification on this page was validated by a thrust-aware EDA
            that reads real GDS files, runs real SPICE simulations, and computes
            Casimir forces from first principles. No hand-waving. No curve
            fitting. Open the simulator.
          </p>

          {/* CTA */}
          <Link
            to="/voidsim"
            className="group relative inline-flex items-center gap-3 overflow-hidden border-2 border-regulus-gold bg-regulus-gold/5 px-10 py-4 font-orbitron text-sm font-bold tracking-[0.15em] text-regulus-gold transition-all duration-500 hover:bg-regulus-gold hover:text-[#0a0a0a] hover:shadow-[0_0_40px_rgba(255,215,0,0.25)]"
          >
            <span className="relative z-10">ENTER VOIDSIM</span>
            <ArrowRight className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            {/* Sweep effect */}
            <div className="absolute inset-0 -translate-x-full bg-regulus-gold transition-transform duration-500 group-hover:translate-x-0" />
          </Link>

          {/* Sub-note */}
          <p className="mt-6 font-share-tech text-[0.6rem] uppercase tracking-[0.2em] text-regulus-text-dim/50">
            58,700+ LOC · 172 tests · 35 modules · 13 generators · Zero mock data · Dual output
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default NarrativeBridge;
