import { motion } from "framer-motion";
import { useCountUp } from "@/hooks/useCountUp";

function AnimatedMetric({ end, suffix, label }: { end: number; suffix: string; label: string }) {
  const { count, ref } = useCountUp(end, 2000);
  return (
    <div ref={ref} className="text-center">
      <div className="font-orbitron text-2xl font-bold text-regulus-gold md:text-3xl">
        {count}
        {suffix}
      </div>
      <div className="mt-1 font-share-tech text-[0.65em] uppercase tracking-[0.15em] text-regulus-text-dim">
        {label}
      </div>
    </div>
  );
}

const FLEET_RESULTS = [
  { chip: "DARK-STAR v3", q: "990,436", status: "PASS" },
  { chip: "DARK-STAR v5", q: "107,744", status: "PASS" },
  { chip: "DARK-TIDE v3", q: "66,855", status: "PASS" },
  { chip: "CHIRAL III", q: "10,628", status: "PASS" },
  { chip: "CHIRAL III v3", q: "6,866", status: "PASS" },
  { chip: "ASSASSIN", q: "534", status: "WARN" },
];

const ARTIFACT_SOURCES = [
  "Thermal expansion asymmetry",
  "Outgassing recoil",
  "Radiometric (Knudsen) forces",
  "EM coupling to power leads",
  "Electrostatic wall attraction",
  "Seismic vibration",
  "Magnetic Lorentz in cables",
];

const ValidationSection = () => {
  return (
    <div className="space-y-12">
      {/* Metrics bar */}
      <div className="flex flex-wrap items-center justify-center gap-8 md:gap-14">
        <AnimatedMetric end={272} suffix="" label="Tests Passing" />
        <AnimatedMetric end={39} suffix="" label="Physics Modules" />
        <AnimatedMetric end={6} suffix="/12" label="Fleet Q > 1000" />
        <AnimatedMetric end={2} suffix=".3" label="Avg FAILs / Chip" />
        <div className="text-center">
          <div className="font-orbitron text-2xl font-bold text-regulus-gold md:text-3xl">0</div>
          <div className="mt-1 font-share-tech text-[0.65em] uppercase tracking-[0.15em] text-regulus-text-dim">
            Mock Data Points
          </div>
        </div>
      </div>

      {/* Fleet Q-Factor Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mx-auto max-w-2xl"
      >
        <h4 className="mb-4 text-center font-orbitron text-xs tracking-[0.15em] text-regulus-copper-trace">
          FLEET Q-FACTOR RESULTS
        </h4>
        <div className="border border-regulus-copper/20 bg-[rgba(8,8,8,0.6)]">
          <div className="grid grid-cols-3 border-b border-regulus-copper/20 px-4 py-2">
            <span className="font-orbitron text-[0.6em] tracking-[0.15em] text-regulus-text-dim">CHIP</span>
            <span className="text-center font-orbitron text-[0.6em] tracking-[0.15em] text-regulus-text-dim">Q-FACTOR</span>
            <span className="text-right font-orbitron text-[0.6em] tracking-[0.15em] text-regulus-text-dim">STATUS</span>
          </div>
          {FLEET_RESULTS.map((r) => (
            <div key={r.chip} className="grid grid-cols-3 border-b border-regulus-copper/10 px-4 py-2.5">
              <span className="font-share-tech text-xs text-regulus-text">{r.chip}</span>
              <span className="text-center font-share-tech text-xs font-bold text-regulus-gold">{r.q}</span>
              <span className={`text-right font-orbitron text-[0.6em] tracking-wider ${
                r.status === "PASS" ? "text-green-400" : "text-amber-400"
              }`}>
                r.status === "PASS" ? "text-green-400" : "text-amber-400"
              }`}>
                {r.status}
              </span>
            </div>
          ))}
        </div>
        <p className="mt-3 text-center font-share-tech text-[0.7em] text-regulus-text-dim">
          Q > 1000 is the minimum threshold for sustained vacuum coupling. 6 of 12 chip designs exceed this. Before the physics pipeline overhaul, 0 of 12 passed.
        </p>
      </motion.div>

      {/* Artifact Protocol */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mx-auto max-w-2xl"
      >
        <h4 className="mb-4 text-center font-orbitron text-xs tracking-[0.15em] text-regulus-copper-trace">
          ARTIFACT BUDGET PROTOCOL
        </h4>
        <p className="mb-4 text-center font-share-tech text-xs leading-relaxed text-regulus-text-dim">
          VoidSim predicts the magnitude of all 7 known systematic false-positive sources before any hardware is built. 
          Thrust signal must exceed 10x the largest artifact for a PASS verdict.
        </p>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {ARTIFACT_SOURCES.map((source, i) => (
            <div
              key={source}
              className="flex items-center gap-2 border border-regulus-copper/10 bg-[rgba(8,8,8,0.4)] px-3 py-2"
            >
              <span className="font-orbitron text-[0.55em] text-regulus-copper">{String(i + 1).padStart(2, "0")}</span>
              <span className="font-share-tech text-[0.7em] text-regulus-text-dim">{source}</span>
            </div>
          ))}
        </div>
        <p className="mt-4 text-center font-share-tech text-[0.7em] italic text-regulus-text-dim">
          Standard approach: measure thrust, discover artifacts after months of debugging. VoidSim approach: predict all artifact magnitudes before measurement. Design the test setup to suppress each below the predicted signal. If any artifact exceeds thrust prediction - do not build the test stand.
        </p>
      </motion.div>
    </div>
  );
};

export default ValidationSection;
