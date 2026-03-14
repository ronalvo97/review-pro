import { motion } from "framer-motion";
import { Activity, Clock, RotateCcw, Zap } from "lucide-react";

interface PhysicsModule {
  id: string;
  name: string;
  tier: string;
  icon: React.ReactNode;
  description: string;
  status: "PASS" | "VALIDATED" | "CYCLING";
  metrics: { label: string; value: string }[];
}

const MODULES: PhysicsModule[] = [
  {
    id: "MOD-01",
    name: "Resonance Validation",
    tier: "TIER 3",
    icon: <Activity className="h-5 w-5" />,
    description:
      "Validates that fractal cavity geometry produces self-reinforcing electromagnetic resonance. Confirms energy accumulation exceeds input by orders of magnitude - the core enabler of vacuum coupling.",
    status: "PASS",
    metrics: [
      { label: "Domain", value: "EM Resonance" },
      { label: "Validation", value: "Analytical + FEM" },
      { label: "Confidence", value: "High" },
    ],
  },
  {
    id: "MOD-04",
    name: "H-Tree Clock Distribution",
    tier: "TIER 1",
    icon: <Clock className="h-5 w-5" />,
    description:
      "Binary fractal routing tree delivers synchronised drive signals to every MEMS actuator on-die. Equal path lengths ensure phase coherence across the full array — standard VLSI clock methodology applied to electromechanical actuation.",
    status: "VALIDATED",
    metrics: [
      { label: "Domain", value: "Signal Routing" },
      { label: "Topology", value: "H-Tree Fractal" },
      { label: "Skew", value: "< 1 ps" },
    ],
  },
  {
    id: "MOD-08",
    name: "Fatigue & Cycling",
    tier: "TIER 2",
    icon: <RotateCcw className="h-5 w-5" />,
    description:
      "MEMS comb actuators undergo billions of mechanical cycles at resonant frequency. This module validates structural endurance against known silicon fatigue curves and predicts operational lifetime under continuous drive.",
    status: "CYCLING",
    metrics: [
      { label: "Domain", value: "MEMS Reliability" },
      { label: "Regime", value: "10¹⁰ cycles" },
      { label: "Margin", value: "> 10× design life" },
    ],
  },
  {
    id: "MOD-17",
    name: "Energy Transfer Optimisation",
    tier: "TIER 2",
    icon: <Zap className="h-5 w-5" />,
    description:
      "Optimises the coupling between the chip's internal electromagnetic environment and the external vacuum. Maximises energy transfer efficiency at the cavity boundary to ensure minimal reflection loss.",
    status: "PASS",
    metrics: [
      { label: "Domain", value: "EM Coupling" },
      { label: "Optimisation", value: "Boundary Match" },
      { label: "Efficiency", value: "> 99%" },
    ],
  },
];

const tierColor: Record<string, string> = {
  "TIER 1": "text-regulus-via",
  "TIER 2": "text-regulus-copper-trace",
  "TIER 3": "text-regulus-gold",
};

const statusColor: Record<string, string> = {
  PASS: "bg-green-500/15 text-green-400 border-green-500/30",
  VALIDATED: "bg-regulus-gold/10 text-regulus-gold border-regulus-gold/30",
  CYCLING: "bg-regulus-copper/10 text-regulus-copper-trace border-regulus-copper/30",
};

const ModuleShowcase = () => {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      {MODULES.map((mod, i) => (
        <motion.div
          key={mod.id}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: i * 0.1 }}
          className="group relative border border-regulus-copper/20 bg-[rgba(12,12,12,0.7)] backdrop-blur-md transition-colors duration-300 hover:border-regulus-gold/40"
          style={{ borderRadius: "2px" }}
        >
          {/* Corner accents */}
          <div className="absolute left-1.5 top-1.5 h-2.5 w-2.5 border-l border-t border-regulus-copper/40 transition-colors group-hover:border-regulus-gold/60" />
          <div className="absolute bottom-1.5 right-1.5 h-2.5 w-2.5 border-b border-r border-regulus-copper/40 transition-colors group-hover:border-regulus-gold/60" />

          <div className="p-7">
            {/* Header */}
            <div className="mb-4 flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center border border-regulus-copper/30 bg-regulus-gold/5 text-regulus-gold">
                  {mod.icon}
                </div>
                <div>
                  <div className="font-orbitron text-xs tracking-[0.12em] text-regulus-text-dim">
                    {mod.id}
                  </div>
                  <h4 className="font-orbitron text-sm text-regulus-gold">{mod.name}</h4>
                </div>
              </div>
              <div className="flex flex-col items-end gap-1.5">
                <span className={`font-orbitron text-[0.6em] tracking-[0.15em] ${tierColor[mod.tier]}`}>
                  {mod.tier}
                </span>
                <span
                  className={`rounded-none border px-2 py-0.5 font-share-tech text-[0.6em] tracking-wider ${statusColor[mod.status]}`}
                >
                  {mod.status}
                </span>
              </div>
            </div>

            {/* Description */}
            <p className="mb-5 font-share-tech text-[0.8em] leading-relaxed text-regulus-text-dim">
              {mod.description}
            </p>

            {/* Metrics */}
            <div className="space-y-0">
              {mod.metrics.map((m) => (
                <div
                  key={m.label}
                  className="flex justify-between border-b border-regulus-copper/10 py-2 font-share-tech text-[0.75em]"
                >
                  <span className="text-regulus-text-dim">{m.label}</span>
                  <span className="font-bold text-regulus-gold">{m.value}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default ModuleShowcase;
