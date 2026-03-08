import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface CalcResult {
  pressure: string;
  baseForce: string;
  enhancedForce: string;
  thrust: string;
  voltage: string;
}

const CasimirCalculator = () => {
  const [gap, setGap] = useState("100");
  const [area, setArea] = useState("1000000");
  const [depth, setDepth] = useState("3");
  const [qfactor, setQfactor] = useState("1000");
  const [result, setResult] = useState<CalcResult | null>(null);
  const [showResult, setShowResult] = useState(false);

  const runCalc = useCallback(() => {
    const gap_nm = parseFloat(gap);
    const area_um2 = parseFloat(area);
    const d = parseInt(depth);
    const Q = parseFloat(qfactor);

    const gap_m = gap_nm * 1e-9;
    const area_m2 = area_um2 * 1e-12;

    const hbar = 1.0545718e-34;
    const c = 2.998e8;
    const pi = Math.PI;

    const pressure = (pi * pi * hbar * c) / (240 * Math.pow(gap_m, 4));
    const baseForce = pressure * area_m2;
    const fractalMultiplier = Math.pow(4, d);
    const enhancedForce = baseForce * fractalMultiplier;
    const thrust = enhancedForce * Q;
    const reactiveV = 100 * Q;

    setResult({
      pressure: pressure.toExponential(3) + " Pa",
      baseForce: (baseForce * 1e6).toFixed(4) + " µN",
      enhancedForce: (enhancedForce * 1e6).toFixed(4) + " µN",
      thrust: (thrust * 1e6).toFixed(2) + " µN",
      voltage: reactiveV.toFixed(0) + " V",
    });
    setShowResult(false);
    // Stagger the reveal
    setTimeout(() => setShowResult(true), 50);
  }, [gap, area, depth, qfactor]);

  const resultRows = result
    ? [
        { label: "Casimir Pressure", value: result.pressure },
        { label: "Base Force", value: result.baseForce },
        { label: "Fractal-Enhanced Force", value: result.enhancedForce },
        { label: "Resonance-Amplified Thrust", value: result.thrust },
        { label: "Internal Reactive Voltage", value: result.voltage },
      ]
    : [];

  const inputClass =
    "w-full border border-regulus-copper/30 bg-black/60 px-4 py-3 font-share-tech text-regulus-gold transition-colors focus:border-regulus-gold focus:shadow-[0_0_10px_rgba(255,215,0,0.1)] focus:outline-none";
  const labelClass = "mb-1.5 block font-share-tech text-xs tracking-[0.08em] text-regulus-copper-trace";

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="relative mx-auto max-w-[900px] border border-regulus-copper/25 bg-[rgba(10,10,10,0.65)] p-10 backdrop-blur-[25px] md:p-12"
    >
      {/* Terminal comment */}
      <div className="absolute left-5 top-3 font-share-tech text-[0.7em] tracking-[0.1em] text-regulus-text-dim">
        {"// CASIMIR FORCE ESTIMATOR v1.0"}
      </div>

      <h3 className="mb-8 text-center font-orbitron text-xl text-regulus-gold md:text-2xl">
        CASIMIR FORCE ESTIMATOR
      </h3>

      <div className="mb-8 grid grid-cols-1 gap-5 md:grid-cols-2">
        <div>
          <label className={labelClass}>GAP DISTANCE (nm)</label>
          <input
            type="number"
            value={gap}
            onChange={(e) => setGap(e.target.value)}
            min={1}
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>ACTIVE AREA (µm²)</label>
          <input
            type="number"
            value={area}
            onChange={(e) => setArea(e.target.value)}
            min={1}
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>FRACTAL RECURSION DEPTH</label>
          <select
            value={depth}
            onChange={(e) => setDepth(e.target.value)}
            className={inputClass}
          >
            <option value="1">Level 1 (4x area)</option>
            <option value="2">Level 2 (16x area)</option>
            <option value="3">Level 3 (64x area)</option>
            <option value="4">Level 4 (256x area)</option>
          </select>
        </div>
        <div>
          <label className={labelClass}>Q-FACTOR</label>
          <input
            type="number"
            value={qfactor}
            onChange={(e) => setQfactor(e.target.value)}
            min={1}
            className={inputClass}
          />
        </div>
      </div>

      <motion.button
        onClick={runCalc}
        whileTap={{ scale: 0.98 }}
        className="w-full border border-regulus-gold-dim bg-regulus-gold/[0.08] py-4 font-orbitron text-sm font-bold uppercase tracking-[0.2em] text-regulus-gold transition-all duration-300 hover:bg-regulus-gold hover:text-regulus-surface hover:shadow-[0_0_30px_rgba(255,215,0,0.3)]"
      >
        COMPUTE
      </motion.button>

      <AnimatePresence>
        {showResult && result && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4 }}
            className="mt-6 overflow-hidden border border-regulus-gold/20 bg-black/30"
          >
            {resultRows.map((row, i) => (
              <motion.div
                key={row.label}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.12, duration: 0.3 }}
                className="flex justify-between border-b border-regulus-copper/10 px-5 py-3.5 font-share-tech text-sm last:border-b-0"
              >
                <span className="text-regulus-text-dim">{row.label}</span>
                <span className="text-lg font-bold text-regulus-gold">{row.value}</span>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default CasimirCalculator;
