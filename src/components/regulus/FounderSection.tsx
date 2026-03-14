import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

const FounderSection = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="mx-auto max-w-2xl text-center"
    >
      {/* Initials avatar */}
      <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center border border-regulus-gold/30 bg-regulus-gold/5">
        <span className="font-orbitron text-2xl font-bold text-regulus-gold">AO</span>
      </div>

      <h3 className="mb-1 font-orbitron text-xl tracking-[0.1em] text-regulus-gold">
        Alvin Ochieng
      </h3>

      <div className="mb-6 flex items-center justify-center gap-1.5 text-regulus-copper-trace">
        <MapPin className="h-3 w-3" />
        <span className="font-share-tech text-xs tracking-[0.1em]">Eldoret, Kenya</span>
      </div>

      <p className="mb-6 font-share-tech text-sm leading-relaxed text-regulus-text-dim">
        Building propulsion at the intersection of geometry and vacuum physics. 
        From GDSII layout to quantum thrust vector - the entire pipeline, one engineer.
        Regulus proves that breakthroughs in fundamental physics don't require billion-dollar 
        labs - they require the right geometry.
      </p>

      <div className="flex flex-wrap items-center justify-center gap-3">
        {["Semiconductor Design", "Quantum Vacuum Physics", "MEMS Engineering", "EDA Development"].map((tag) => (
          <span
            key={tag}
            className="border border-regulus-copper/20 bg-regulus-copper/5 px-3 py-1 font-share-tech text-[0.65em] tracking-[0.1em] text-regulus-copper-trace"
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  );
};

export default FounderSection;
