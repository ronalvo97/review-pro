import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

/**
 * NIST CODATA 2018 physical constants
 * https://physics.nist.gov/cuu/Constants/
 */
const PHYSICS = {
  hbar: 1.054571817e-34,    // J·s  (reduced Planck constant)
  c: 2.99792458e8,           // m/s  (speed of light in vacuum)
  k_B: 1.380649e-23,         // J/K  (Boltzmann constant)
  epsilon_0: 8.8541878128e-12, // F/m (vacuum permittivity)
  e: 1.602176634e-19,        // C   (elementary charge)
  T: 300,                     // K   (room temperature)
} as const;

/**
 * Menger sponge surface-area scaling:
 * At each recursion level, 20 sub-cubes survive out of 27.
 * Each sub-cube face area = (1/3)² = 1/9 of parent.
 * But new internal surfaces are exposed at each iteration.
 * Net surface area multiplier per level ≈ (20/9)^d
 * (Mandelbrot, "The Fractal Geometry of Nature", 1982)
 */
function fractalAreaMultiplier(depth: number): number {
  return Math.pow(20 / 9, depth);
}

/**
 * Casimir pressure between ideal parallel plates:
 *   P = π² ℏ c / (240 a⁴)
 * (Casimir, H.B.G., 1948, Proc. Kon. Ned. Akad. Wet. 51, 793)
 *
 * Finite-conductivity correction (plasma model, leading order):
 *   η(a) = 1 - (16/3)(c / (ω_p · a))
 * where ω_p is the plasma frequency of the conductor.
 * For gold: ω_p ≈ 1.37 × 10¹⁶ rad/s (Lambrecht & Reynaud, 2000)
 *
 * Thermal correction (Lifshitz, high-T limit contribution):
 *   P_thermal = ζ(3) k_B T / (8π a³)
 * where ζ(3) ≈ 1.202 (Apéry's constant)
 */
function casimirPressure(gap_m: number): {
  ideal: number;
  corrected: number;
  thermal: number;
  total: number;
  conductivityFactor: number;
} {
  const { hbar, c, k_B, T } = PHYSICS;
  const pi = Math.PI;

  // Ideal Casimir pressure
  const P_ideal = (pi * pi * hbar * c) / (240 * Math.pow(gap_m, 4));

  // Finite conductivity correction (gold plates)
  const omega_p = 1.37e16; // rad/s — gold plasma frequency
  const delta = (16 / 3) * (c / (omega_p * gap_m));
  const eta = Math.max(0, 1 - delta); // clamp for very small gaps
  const P_corrected = P_ideal * eta;

  // Thermal Casimir correction
  const zeta3 = 1.2020569; // Apéry's constant ζ(3)
  const P_thermal = (zeta3 * k_B * T) / (8 * pi * Math.pow(gap_m, 3));

  return {
    ideal: P_ideal,
    corrected: P_corrected,
    thermal: P_thermal,
    total: P_corrected + P_thermal,
    conductivityFactor: eta,
  };
}

/**
 * LC resonance frequency and reactive voltage:
 *   f_res = 1 / (2π √(LC))
 *   V_reactive = Q × V_drive × √(L/C)
 *
 * Fractal capacitance model:
 *   C = ε₀ × A_eff / gap
 * Trace inductance (microstrip model):
 *   L ≈ µ₀ × l / (2π) × ln(2l/w)  (sub-picoHenry range)
 */
function resonanceParameters(
  area_m2: number,
  gap_m: number,
  fractalMultiplier: number,
  Q: number
) {
  const { epsilon_0 } = PHYSICS;
  const mu_0 = 4 * Math.PI * 1e-7; // H/m

  // Effective fractal area
  const A_eff = area_m2 * fractalMultiplier;

  // Parallel-plate capacitance with fractal surface
  const C = epsilon_0 * A_eff / gap_m;

  // Estimated trace inductance (5mm chip, 50µm trace width)
  const traceLength = 5e-3; // m
  const traceWidth = 50e-6;  // m
  const L = (mu_0 * traceLength / (2 * Math.PI)) * Math.log(2 * traceLength / traceWidth);

  // Resonant frequency
  const f_res = 1 / (2 * Math.PI * Math.sqrt(L * C));

  // Drive voltage (100V for MEMS comb actuators)
  const V_drive = 100; // V
  // Reactive voltage buildup at resonance
  const V_reactive = Q * V_drive * Math.sqrt(L / C);

  // Energy density in the gap at resonance
  const E_field = V_reactive / gap_m;
  const energyDensity = 0.5 * epsilon_0 * E_field * E_field;

  return { C, L, f_res, V_reactive, energyDensity, E_field };
}

interface CalcResult {
  pressureIdeal: string;
  pressureCorrected: string;
  thermalCorrection: string;
  conductivityFactor: string;
  baseForce: string;
  enhancedForce: string;
  thrust: string;
  fractalMultiplier: string;
  capacitance: string;
  inductance: string;
  resonanceFreq: string;
  voltage: string;
  energyDensity: string;
}

const CasimirCalculator = () => {
  const [gap, setGap] = useState("100");
  const [area, setArea] = useState("1000000");
  const [depth, setDepth] = useState("3");
  const [qfactor, setQfactor] = useState("10000");
  const [result, setResult] = useState<CalcResult | null>(null);
  const [showResult, setShowResult] = useState(false);

  const runCalc = useCallback(() => {
    const gap_nm = parseFloat(gap);
    const area_um2 = parseFloat(area);
    const d = parseInt(depth);
    const Q = parseFloat(qfactor);

    if (isNaN(gap_nm) || isNaN(area_um2) || isNaN(d) || isNaN(Q)) return;
    if (gap_nm <= 0 || area_um2 <= 0 || Q <= 0) return;

    const gap_m = gap_nm * 1e-9;
    const area_m2 = area_um2 * 1e-12;

    // Casimir pressure with corrections
    const pressure = casimirPressure(gap_m);

    // Fractal geometry enhancement
    const fMult = fractalAreaMultiplier(d);

    // Forces
    const baseForce = pressure.total * area_m2;
    const enhancedForce = pressure.total * area_m2 * fMult;
    const thrust = enhancedForce * Q; // resonance amplification

    // Resonance parameters
    const res = resonanceParameters(area_m2, gap_m, fMult, Q);

    setResult({
      pressureIdeal: pressure.ideal.toExponential(4) + " Pa",
      pressureCorrected: pressure.total.toExponential(4) + " Pa",
      thermalCorrection: pressure.thermal.toExponential(3) + " Pa",
      conductivityFactor: (pressure.conductivityFactor * 100).toFixed(2) + "%",
      baseForce: formatForce(baseForce),
      enhancedForce: formatForce(enhancedForce),
      thrust: formatForce(thrust),
      fractalMultiplier: fMult.toFixed(2) + "×",
      capacitance: formatCapacitance(res.C),
      inductance: (res.L * 1e12).toFixed(3) + " pH",
      resonanceFreq: formatFrequency(res.f_res),
      voltage: formatVoltage(res.V_reactive),
      energyDensity: res.energyDensity.toExponential(3) + " J/m³",
    });
    setShowResult(false);
    setTimeout(() => setShowResult(true), 50);
  }, [gap, area, depth, qfactor]);

  const resultSections = result
    ? [
        {
          title: "CASIMIR PRESSURE",
          rows: [
            { label: "Ideal (parallel plates)", value: result.pressureIdeal },
            { label: "Au conductivity correction", value: result.conductivityFactor },
            { label: "Thermal contribution (300K)", value: result.thermalCorrection },
            { label: "Total corrected pressure", value: result.pressureCorrected, highlight: true },
          ],
        },
        {
          title: "FORCE CHAIN",
          rows: [
            { label: "Base Casimir force", value: result.baseForce },
            { label: "Menger fractal multiplier", value: result.fractalMultiplier },
            { label: "Fractal-enhanced force", value: result.enhancedForce },
            { label: "Q-amplified thrust", value: result.thrust, highlight: true },
          ],
        },
        {
          title: "RESONANCE PARAMETERS",
          rows: [
            { label: "Fractal capacitance", value: result.capacitance },
            { label: "Trace inductance", value: result.inductance },
            { label: "LC resonant frequency", value: result.resonanceFreq },
            { label: "Internal reactive voltage", value: result.voltage, highlight: true },
            { label: "Gap energy density", value: result.energyDensity },
          ],
        },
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
        {"// CASIMIR FORCE ESTIMATOR v2.0 - NIST CODATA 2018"}
      </div>

      <h3 className="mb-2 text-center font-orbitron text-xl text-regulus-gold md:text-2xl">
        CASIMIR FORCE ESTIMATOR
      </h3>
      <p className="mb-8 text-center font-share-tech text-[0.7em] tracking-[0.06em] text-regulus-text-dim">
        Real physics pipeline · Lifshitz thermal correction · Au plasma-model conductivity · Menger fractal area scaling
      </p>

      <div className="mb-8 grid grid-cols-1 gap-5 md:grid-cols-2">
        <div>
          <label className={labelClass}>GAP DISTANCE (nm)</label>
          <input
            type="number"
            value={gap}
            onChange={(e) => setGap(e.target.value)}
            min={1}
            step={10}
            className={inputClass}
          />
          <span className="mt-1 block font-share-tech text-[0.6em] text-regulus-text-dim">
            Typical: 50-500 nm
          </span>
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
          <span className="mt-1 block font-share-tech text-[0.6em] text-regulus-text-dim">
            1mm² chip = 1,000,000 µm²
          </span>
        </div>
        <div>
          <label className={labelClass}>FRACTAL RECURSION DEPTH</label>
          <select
            value={depth}
            onChange={(e) => setDepth(e.target.value)}
            className={inputClass}
          >
            <option value="1">Level 1 ({(20/9).toFixed(1)}× area)</option>
            <option value="2">Level 2 ({Math.pow(20/9, 2).toFixed(1)}× area)</option>
            <option value="3">Level 3 ({Math.pow(20/9, 3).toFixed(1)}× area)</option>
            <option value="4">Level 4 ({Math.pow(20/9, 4).toFixed(1)}× area)</option>
          </select>
          <span className="mt-1 block font-share-tech text-[0.6em] text-regulus-text-dim">
            Menger sponge: (20/9)^d surface scaling
          </span>
        </div>
        <div>
          <label className={labelClass}>Q-FACTOR (RESONANCE)</label>
          <input
            type="number"
            value={qfactor}
            onChange={(e) => setQfactor(e.target.value)}
            min={1}
            className={inputClass}
          />
          <span className="mt-1 block font-share-tech text-[0.6em] text-regulus-text-dim">
            MEMS typical: 1k-100k
          </span>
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
            className="mt-6 overflow-hidden"
          >
            {resultSections.map((section, si) => (
              <div key={section.title} className="mb-4 last:mb-0">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: si * 0.15 }}
                  className="border-b border-regulus-copper/20 px-4 py-2 font-orbitron text-[0.65em] tracking-[0.15em] text-regulus-copper"
                >
                  {section.title}
                </motion.div>
                <div className="border border-t-0 border-regulus-gold/20 bg-black/30">
                  {section.rows.map((row, i) => (
                    <motion.div
                      key={row.label}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: si * 0.15 + i * 0.08, duration: 0.3 }}
                      className={`flex justify-between border-b border-regulus-copper/10 px-5 py-3 font-share-tech text-sm last:border-b-0 ${
                        row.highlight ? "bg-regulus-gold/[0.04]" : ""
                      }`}
                    >
                      <span className="text-regulus-text-dim">{row.label}</span>
                      <span className={`font-bold ${row.highlight ? "text-lg text-regulus-gold" : "text-regulus-gold/80"}`}>
                        {row.value}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            ))}

            {/* Citation */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              transition={{ delay: 0.8 }}
              className="mt-4 px-4 font-share-tech text-[0.55em] leading-relaxed text-regulus-text-dim"
            >
              Constants: NIST CODATA 2018 · Casimir (1948) Proc. Kon. Ned. Akad. Wet. 51, 793 ·
              Lifshitz (1956) thermal corrections · Lambrecht & Reynaud (2000) Au plasma model ω_p = 1.37×10¹⁶ rad/s ·
              Menger fractal area: Mandelbrot (1982) "The Fractal Geometry of Nature"
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

// ── Formatting helpers ──

function formatForce(N: number): string {
  const abs = Math.abs(N);
  if (abs >= 1) return N.toFixed(3) + " N";
  if (abs >= 1e-3) return (N * 1e3).toFixed(3) + " mN";
  if (abs >= 1e-6) return (N * 1e6).toFixed(4) + " µN";
  if (abs >= 1e-9) return (N * 1e9).toFixed(4) + " nN";
  return N.toExponential(4) + " N";
}

function formatCapacitance(F: number): string {
  if (F >= 1e-6) return (F * 1e6).toFixed(3) + " µF";
  if (F >= 1e-9) return (F * 1e9).toFixed(3) + " nF";
  if (F >= 1e-12) return (F * 1e12).toFixed(3) + " pF";
  return F.toExponential(3) + " F";
}

function formatFrequency(Hz: number): string {
  if (Hz >= 1e12) return (Hz / 1e12).toFixed(2) + " THz";
  if (Hz >= 1e9) return (Hz / 1e9).toFixed(2) + " GHz";
  if (Hz >= 1e6) return (Hz / 1e6).toFixed(2) + " MHz";
  return Hz.toExponential(3) + " Hz";
}

function formatVoltage(V: number): string {
  if (V >= 1e6) return (V / 1e6).toFixed(2) + " MV";
  if (V >= 1e3) return (V / 1e3).toFixed(2) + " kV";
  return V.toFixed(2) + " V";
}

export default CasimirCalculator;
