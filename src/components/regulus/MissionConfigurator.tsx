import { useState, useMemo } from "react";
import { motion } from "framer-motion";

/**
 * Mission Configurator
 *
 * Calculates how many Regulus tiles are needed for indefinite
 * station-keeping given a satellite class, orbit, and drag environment.
 *
 * Physics: Atmospheric drag at altitude h:
 *   F_drag = 0.5 × ρ(h) × v² × C_d × A_sat
 *
 * Atmospheric density model (exponential approximation):
 *   ρ(h) = ρ₀ × exp(-(h - h₀) / H)
 * Scale heights from NRLMSISE-00 standard atmosphere model.
 *
 * Orbital velocity (circular):
 *   v = √(GM_earth / (R_earth + h))
 *
 * References:
 *   - NRLMSISE-00: Picone et al. (2002) J. Geophys. Res. 107, A12
 *   - Vallado, D.A. "Fundamentals of Astrodynamics" 4th ed.
 *   - C_d ≈ 2.2 for typical satellite geometries (Sentman, 1961)
 */

const GM_EARTH = 3.986004418e14; // m³/s² (geocentric gravitational constant)
const R_EARTH = 6371e3;          // m (mean Earth radius)
const C_D = 2.2;                 // drag coefficient (standard for LEO)

interface SatelliteClass {
  name: string;
  mass: number;      // kg
  area: number;       // m² (cross-sectional)
  description: string;
}

const SATELLITES: SatelliteClass[] = [
  { name: "1U CubeSat", mass: 1.3, area: 0.01, description: "10×10×10 cm, university-class" },
  { name: "6U CubeSat", mass: 8, area: 0.06, description: "10×20×30 cm, commercial imaging" },
  { name: "Small Sat", mass: 150, area: 1.0, description: "~150 kg, Earth observation" },
  { name: "MEO Comsat", mass: 1500, area: 15, description: "~1500 kg, communications" },
  { name: "GEO Platform", mass: 5000, area: 50, description: "~5000 kg, broadcast/relay" },
];

interface OrbitProfile {
  name: string;
  altitude: number;   // km
  description: string;
}

const ORBITS: OrbitProfile[] = [
  { name: "VLEO", altitude: 250, description: "Very Low Earth Orbit - high drag, high resolution" },
  { name: "LEO", altitude: 400, description: "Low Earth Orbit - ISS altitude, moderate drag" },
  { name: "SSO", altitude: 600, description: "Sun-Synchronous - remote sensing standard" },
  { name: "MEO", altitude: 2000, description: "Medium Earth Orbit - navigation constellation" },
  { name: "GEO", altitude: 35786, description: "Geostationary - negligible drag, solar pressure dominant" },
];

/**
 * Exponential atmospheric density model (NRLMSISE-00 approximation)
 * Returns density in kg/m³
 */
function atmosphericDensity(altitude_km: number): number {
  // Scale heights and base densities for different altitude bands
  // Simplified from NRLMSISE-00 mean solar activity
  if (altitude_km < 200) {
    return 2.53e-10 * Math.exp(-(altitude_km - 200) / 37);
  } else if (altitude_km < 400) {
    return 2.53e-10 * Math.exp(-(altitude_km - 200) / 52);
  } else if (altitude_km < 600) {
    return 6.98e-13 * Math.exp(-(altitude_km - 400) / 62);
  } else if (altitude_km < 1000) {
    return 1.45e-14 * Math.exp(-(altitude_km - 600) / 85);
  } else {
    // Above 1000 km: essentially zero atmospheric drag
    // Solar radiation pressure dominates
    return 1e-18;
  }
}

/**
 * Solar radiation pressure force
 * P_srp = L_sun / (4π c r²) × A × (1 + reflectivity)
 * ≈ 4.56e-6 N/m² at 1 AU
 */
function solarRadiationPressureForce(area_m2: number): number {
  const P_srp = 4.56e-6; // N/m² at 1 AU
  const reflectivity = 0.3; // typical
  return P_srp * area_m2 * (1 + reflectivity);
}

function orbitalVelocity(altitude_km: number): number {
  const r = R_EARTH + altitude_km * 1000;
  return Math.sqrt(GM_EARTH / r);
}

function dragForce(altitude_km: number, area_m2: number): number {
  const rho = atmosphericDensity(altitude_km);
  const v = orbitalVelocity(altitude_km);
  return 0.5 * rho * v * v * C_D * area_m2;
}

function orbitalPeriod(altitude_km: number): number {
  const r = R_EARTH + altitude_km * 1000;
  return 2 * Math.PI * Math.sqrt(Math.pow(r, 3) / GM_EARTH);
}

const THRUST_PER_TILE = 500e-6; // 500 µN per 100-chip tile (conservative Regulus I estimate)

function formatSI(value: number, unit: string): string {
  if (value === 0) return `0 ${unit}`;
  const abs = Math.abs(value);
  if (abs >= 1) return `${value.toFixed(2)} ${unit}`;
  if (abs >= 1e-3) return `${(value * 1e3).toFixed(2)} m${unit}`;
  if (abs >= 1e-6) return `${(value * 1e6).toFixed(2)} µ${unit}`;
  if (abs >= 1e-9) return `${(value * 1e9).toFixed(2)} n${unit}`;
  if (abs >= 1e-12) return `${(value * 1e12).toFixed(2)} p${unit}`;
  return `${value.toExponential(2)} ${unit}`;
}

const MissionConfigurator = () => {
  const [satIndex, setSatIndex] = useState(1);
  const [orbitIndex, setOrbitIndex] = useState(1);

  const result = useMemo(() => {
    const sat = SATELLITES[satIndex];
    const orbit = ORBITS[orbitIndex];

    const F_drag = dragForce(orbit.altitude, sat.area);
    const F_srp = solarRadiationPressureForce(sat.area);
    const F_total = F_drag + F_srp;

    const tilesNeeded = Math.ceil(F_total / THRUST_PER_TILE);
    const tileMass = tilesNeeded * 0.005; // ~5g per tile
    const massFraction = (tileMass / sat.mass) * 100;

    const v = orbitalVelocity(orbit.altitude);
    const period = orbitalPeriod(orbit.altitude);
    const rho = atmosphericDensity(orbit.altitude);

    // Lifetime without Regulus: approximate orbital decay
    // Using King-Hele formula: Δa/rev ≈ -2π C_d A ρ a² / m
    const a = R_EARTH + orbit.altitude * 1000;
    const decayPerOrbit = 2 * Math.PI * C_D * sat.area * rho * a * a / sat.mass;
    const orbitsToDecay = F_drag > 1e-15 ? (50e3 / Math.max(decayPerOrbit, 1e-10)) : Infinity;
    const daysToDecay = (orbitsToDecay * period) / 86400;

    return {
      sat,
      orbit,
      F_drag,
      F_srp,
      F_total,
      tilesNeeded,
      tileMass,
      massFraction,
      v,
      period,
      rho,
      daysToDecay,
      dragDominant: F_drag > F_srp,
    };
  }, [satIndex, orbitIndex]);

  const selectClass =
    "w-full border border-regulus-copper/30 bg-black/80 px-3 py-2.5 font-share-tech text-sm text-regulus-gold transition-colors focus:border-regulus-gold focus:outline-none appearance-none cursor-pointer";

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="relative mx-auto max-w-[900px] border border-regulus-copper/25 bg-[rgba(10,10,10,0.65)] p-6 backdrop-blur-[25px] md:p-10"
    >
      <div className="absolute left-5 top-3 font-share-tech text-[0.7em] tracking-[0.1em] text-regulus-text-dim">
        {"// MISSION CONFIGURATOR — ORBITAL MECHANICS v1.0"}
      </div>

      <h3 className="mb-1 mt-4 text-center font-orbitron text-lg text-regulus-gold md:text-xl">
        STATION-KEEPING CONFIGURATOR
      </h3>
      <p className="mx-auto mb-8 max-w-xl text-center font-share-tech text-[0.8em] leading-relaxed text-regulus-text-dim">
        Select a satellite class and orbit to calculate the number of Regulus tiles required
        for indefinite propellantless station-keeping.
      </p>

      {/* Inputs */}
      <div className="mx-auto mb-8 grid max-w-2xl grid-cols-1 gap-6 md:grid-cols-2">
        <div>
          <label className="mb-1.5 block font-share-tech text-xs tracking-[0.08em] text-regulus-copper-trace">
            SATELLITE CLASS
          </label>
          <select
            value={satIndex}
            onChange={(e) => setSatIndex(parseInt(e.target.value))}
            className={selectClass}
          >
            {SATELLITES.map((s, i) => (
              <option key={s.name} value={i}>
                {s.name} — {s.description}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="mb-1.5 block font-share-tech text-xs tracking-[0.08em] text-regulus-copper-trace">
            ORBIT
          </label>
          <select
            value={orbitIndex}
            onChange={(e) => setOrbitIndex(parseInt(e.target.value))}
            className={selectClass}
          >
            {ORBITS.map((o, i) => (
              <option key={o.name} value={i}>
                {o.name} ({o.altitude} km) — {o.description}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Results */}
      <div className="mx-auto max-w-2xl space-y-4">
        {/* Primary answer */}
        <div className="border border-regulus-gold/30 bg-regulus-gold/5 p-5 text-center">
          <div className="font-share-tech text-[0.7em] tracking-[0.15em] text-regulus-copper-trace">
            TILES REQUIRED FOR INDEFINITE STATION-KEEPING
          </div>
          <div className="mt-2 font-orbitron text-3xl font-bold text-regulus-gold md:text-4xl">
            {result.tilesNeeded === 0 ? "< 1" : result.tilesNeeded.toLocaleString()}
          </div>
          <div className="mt-1 font-share-tech text-[0.75em] text-regulus-text-dim">
            {result.tilesNeeded > 0 && (
              <>
                {(result.tileMass * 1000).toFixed(1)}g total mass
                ({result.massFraction < 0.01 ? "< 0.01" : result.massFraction.toFixed(2)}% of spacecraft)
              </>
            )}
          </div>
          <div className="mt-1 font-share-tech text-[0.65em] text-regulus-gold/60">
            ISP: ∞ · PROPELLANT MASS: 0 kg · MISSION LIFETIME: UNLIMITED
          </div>
        </div>

        {/* Breakdown */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {/* Drag environment */}
          <div className="border border-regulus-copper/20 bg-[rgba(12,12,12,0.7)] p-5">
            <div className="mb-3 font-orbitron text-[0.6em] tracking-[0.2em] text-regulus-copper-trace">
              DRAG ENVIRONMENT
            </div>
            <div className="space-y-2 font-share-tech text-[0.78em]">
              <Row label="Atmospheric density" value={result.rho.toExponential(2) + " kg/m³"} />
              <Row label="Orbital velocity" value={(result.v / 1000).toFixed(2) + " km/s"} />
              <Row label="Atmospheric drag" value={formatSI(result.F_drag, "N")} />
              <Row label="Solar radiation pressure" value={formatSI(result.F_srp, "N")} />
              <Row label="Total perturbation" value={formatSI(result.F_total, "N")} highlight />
              <Row
                label="Dominant force"
                value={result.dragDominant ? "ATMOSPHERIC" : "SOLAR PRESSURE"}
              />
            </div>
          </div>

          {/* Regulus solution */}
          <div className="border border-regulus-copper/20 bg-[rgba(12,12,12,0.7)] p-5">
            <div className="mb-3 font-orbitron text-[0.6em] tracking-[0.2em] text-regulus-copper-trace">
              REGULUS SOLUTION
            </div>
            <div className="space-y-2 font-share-tech text-[0.78em]">
              <Row label="Thrust per tile" value="500 µN" />
              <Row label="Tiles required" value={result.tilesNeeded.toString()} highlight />
              <Row label="System mass" value={(result.tileMass * 1000).toFixed(1) + " g"} />
              <Row label="Mass fraction" value={result.massFraction < 0.01 ? "< 0.01%" : result.massFraction.toFixed(2) + "%"} />
              <Row label="Orbital period" value={(result.period / 60).toFixed(1) + " min"} />
              <Row
                label="Without Regulus"
                value={
                  result.daysToDecay > 365 * 100
                    ? "Stable orbit"
                    : result.daysToDecay > 365
                      ? `~${(result.daysToDecay / 365).toFixed(1)} yr decay`
                      : `~${result.daysToDecay.toFixed(0)} day decay`
                }
              />
            </div>
          </div>
        </div>
      </div>

      {/* Citation */}
      <div className="mt-6 border-t border-regulus-copper/10 pt-4">
        <p className="text-center font-share-tech text-[0.55em] italic text-regulus-text-dim/60">
          Atmospheric model: NRLMSISE-00 (Picone et al. 2002) mean solar activity ·
          Orbital mechanics: Vallado "Fundamentals of Astrodynamics" 4th ed. ·
          C_d = 2.2 (Sentman 1961) · SRP = 4.56 µN/m² at 1 AU
        </p>
      </div>
    </motion.div>
  );
};

function Row({
  label,
  value,
  highlight,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div className="flex justify-between border-b border-regulus-copper/10 pb-1.5">
      <span className="text-regulus-text-dim">{label}</span>
      <span className={highlight ? "font-bold text-regulus-gold" : "text-regulus-gold/80"}>
        {value}
      </span>
    </div>
  );
}

export default MissionConfigurator;
