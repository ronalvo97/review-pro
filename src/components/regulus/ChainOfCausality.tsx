import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Hexagon, Radio, Waves, Rocket, Zap, Signal, Thermometer } from "lucide-react";

const STAGES = [
  {
    icon: <Hexagon className="h-6 w-6" />,
    label: "GEOMETRY",
    sub: "Fractal Cavity Architecture",
    detail: "Sub-wavelength structures create electromagnetic boundary conditions impossible in flat geometries.",
  },
  {
    icon: <Radio className="h-6 w-6" />,
    label: "RESONANCE",
    sub: "Self-Reinforcing Fields",
    detail: "Cavity geometry traps and amplifies electromagnetic energy across recursive fractal scales.",
  },
  {
    icon: <Waves className="h-6 w-6" />,
    label: "VACUUM MODULATION",
    sub: "Zero-Point Asymmetry",
    detail: "Amplified fields perturb the local quantum vacuum, creating a measurable radiation pressure differential.",
  },
];

const OUTPUTS = [
  {
    icon: <Rocket className="h-5 w-5" />,
    label: "THRUST",
    sub: "Propellantless Force",
    detail: "Net momentum transfer from asymmetric vacuum radiation pressure. No exhaust. No propellant. ISP = infinite.",
  },
  {
    icon: <Zap className="h-5 w-5" />,
    label: "ELECTRICITY",
    sub: "DCE Energy Harvesting",
    detail: "LC reactive voltage rectified into DC power. Works in eclipse, lunar night, deep space - anywhere the vacuum exists.",
  },
  {
    icon: <Signal className="h-5 w-5" />,
    label: "EM RADIATION",
    sub: "Coherent THz/GHz Emission",
    detail: "Fractal cavity resonance emits steerable electromagnetic beams. Communication, sensing, and radar from the chip aperture.",
  },
  {
    icon: <Thermometer className="h-5 w-5" />,
    label: "COOLING",
    sub: "Endothermic Operation",
    detail: "Phononic thermal diode converts waste heat into thrust. The chip gets colder as it accelerates. Thermodynamically consistent.",
  },
];

const ChainOfCausality = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <div ref={ref} className="relative">
      {/* Connecting line */}
      <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 md:block">
        <motion.div
          className="h-full w-full bg-gradient-to-b from-transparent via-regulus-gold/30 to-transparent"
          initial={{ scaleY: 0 }}
          animate={inView ? { scaleY: 1 } : {}}
          transition={{ duration: 1.5, ease: "easeOut" }}
          style={{ transformOrigin: "top" }}
        />
      </div>

      <div className="flex flex-col items-center gap-0">
        {STAGES.map((stage, i) => {
          const isEven = i % 2 === 0;
          return (
            <div key={stage.label} className="relative w-full">
              {i > 0 && (
                <motion.div
                  className="mx-auto flex h-10 w-px items-center justify-center md:hidden"
                  initial={{ opacity: 0 }}
                  animate={inView ? { opacity: 1 } : {}}
                  transition={{ delay: i * 0.3 }}
                >
                  <div className="h-full w-px bg-regulus-gold/20" />
                </motion.div>
              )}

              <motion.div
                initial={{ opacity: 0, x: isEven ? -40 : 40, y: 20 }}
                animate={inView ? { opacity: 1, x: 0, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.3 + 0.2 }}
                className={`relative mx-auto flex max-w-3xl items-center gap-6 py-6 md:py-10 ${
                  isEven ? "md:flex-row" : "md:flex-row-reverse"
                } flex-col`}
              >
                <div
                  className={`flex-1 border border-regulus-copper/20 bg-[rgba(12,12,12,0.7)] p-6 backdrop-blur-md transition-colors duration-300 hover:border-regulus-gold/40 ${
                    isEven ? "md:text-right" : "md:text-left"
                  } text-center`}
                  style={{ borderRadius: "2px" }}
                >
                  <div className="font-orbitron text-[0.6em] tracking-[0.2em] text-regulus-copper-trace">
                    STAGE {String(i + 1).padStart(2, "0")}
                  </div>
                  <h4 className="mt-1 font-orbitron text-sm tracking-[0.12em] text-regulus-gold">
                    {stage.label}
                  </h4>
                  <div className="mt-0.5 font-share-tech text-[0.7em] text-regulus-text-dim">
                    {stage.sub}
                  </div>
                  <p className="mt-3 font-share-tech text-[0.78em] leading-relaxed text-regulus-text-dim">
                    {stage.detail}
                  </p>
                </div>

                <motion.div
                  className="z-10 flex h-14 w-14 shrink-0 items-center justify-center border border-regulus-gold/40 bg-regulus-surface text-regulus-gold"
                  animate={inView ? { boxShadow: "0 0 20px hsl(51 100% 50% / 0.15)" } : {}}
                  transition={{ delay: i * 0.3 + 0.5, duration: 0.5 }}
                  style={{ borderRadius: "2px" }}
                >
                  {stage.icon}
                </motion.div>

                <div className="hidden flex-1 md:block" />
              </motion.div>
            </div>
          );
        })}
      </div>

      {/* Fork label */}
      <motion.div
        className="mx-auto my-6 w-fit border border-regulus-gold/20 px-5 py-2 text-center"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={inView ? { opacity: 1, scale: 1 } : {}}
        transition={{ delay: 1.2, duration: 0.5 }}
        style={{ borderRadius: "2px" }}
      >
        <div className="font-orbitron text-[0.6em] tracking-[0.2em] text-regulus-gold">
          FOUR PRIMARY OUTPUTS FROM ONE DIE
        </div>
      </motion.div>

      {/* 3 Output cards */}
      <div className="mx-auto grid max-w-3xl grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        {OUTPUTS.map((output, i) => (
          <motion.div
            key={output.label}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 1.4 + i * 0.15, duration: 0.5 }}
            className="border border-regulus-copper/20 bg-[rgba(12,12,12,0.7)] p-5 text-center backdrop-blur-md transition-colors duration-300 hover:border-regulus-gold/40"
            style={{ borderRadius: "2px" }}
          >
            <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center border border-regulus-gold/30 bg-regulus-gold/5 text-regulus-gold" style={{ borderRadius: "2px" }}>
              {output.icon}
            </div>
            <h4 className="font-orbitron text-xs tracking-[0.12em] text-regulus-gold">
              {output.label}
            </h4>
            <div className="mt-0.5 font-share-tech text-[0.65em] text-regulus-copper-trace">
              {output.sub}
            </div>
            <p className="mt-2 font-share-tech text-[0.72em] leading-relaxed text-regulus-text-dim">
              {output.detail}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Conservation badge */}
      <motion.div
        className="mx-auto mt-8 w-fit border border-regulus-gold/30 px-6 py-3 text-center"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={inView ? { opacity: 1, scale: 1 } : {}}
        transition={{ delay: 2.0, duration: 0.5 }}
        style={{ borderRadius: "2px" }}
      >
        <div className="font-orbitron text-[0.65em] tracking-[0.2em] text-regulus-gold-dim">
          CONSERVATION COMPLIANT
        </div>
        <div className="mt-1 font-share-tech text-[0.7em] text-regulus-text-dim">
          Momentum conserved via vacuum field recoil. Energy conserved via DCE boundary work. No violation of any conservation law.
        </div>
      </motion.div>
    </div>
  );
};

export default ChainOfCausality;
