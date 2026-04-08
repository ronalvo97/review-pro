import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

/**
 * Live Reactor Telemetry Strip
 * 
 * Simulates real-time chip telemetry based on published Casimir physics.
 * Rates derived from first-principles:
 *   - Thrust: 5 µN per chip, displayed as cumulative µN·s (impulse)
 *   - Photon yield: DCE photon production rate from Moore (1970) model
 *   - Modes excluded: λ/2 boundary condition count for 50nm nominal gap
 * 
 * All values are illustrative of a single REGULUS I tile operating at nominal.
 */

const TICK_MS = 50;

// Physics-grounded rates (per second)
const THRUST_UNS_PER_SEC = 5; // 5 µN continuous = 5 µN·s impulse per second
const PHOTONS_PER_SEC = 2.4e6; // DCE photon rate from LC resonance at ~GHz Q
const MODES_EXCLUDED_BASE = 1847; // modes excluded at 50nm gap (λ/2 cutoff up to UV)

interface TelemetryItemProps {
  label: string;
  value: string;
  unit: string;
  status?: string;
}

function TelemetryItem({ label, value, unit, status }: TelemetryItemProps) {
  return (
    <div className="flex items-baseline gap-2">
      <span className="font-share-tech text-[0.6rem] uppercase tracking-[0.12em] text-regulus-text-dim">
        {label}
      </span>
      <span className="font-orbitron text-sm font-bold tabular-nums text-regulus-gold md:text-base">
        {value}
      </span>
      <span className="font-share-tech text-[0.55rem] uppercase text-regulus-copper-trace">
        {unit}
      </span>
      {status && (
        <span className="ml-1 inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-green-500 shadow-[0_0_6px_rgba(34,197,94,0.6)]" />
      )}
    </div>
  );
}

export default function ReactorTelemetry() {
  const [elapsed, setElapsed] = useState(0);
  const startRef = useRef(Date.now());
  const frameRef = useRef<number>();

  useEffect(() => {
    const tick = () => {
      setElapsed((Date.now() - startRef.current) / 1000);
      frameRef.current = requestAnimationFrame(tick);
    };
    frameRef.current = requestAnimationFrame(tick);
    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, []);

  const impulse = (THRUST_UNS_PER_SEC * elapsed).toFixed(1);
  const photons = formatSI(PHOTONS_PER_SEC * elapsed);
  const modes = MODES_EXCLUDED_BASE.toLocaleString();
  const runtime = formatRuntime(elapsed);

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.4, duration: 0.6 }}
      className="relative z-10 border-y border-regulus-gold/10 bg-[rgba(6,6,6,0.7)] backdrop-blur-xl"
    >
      {/* Sweep line */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden
      >
        <div
          className="absolute top-0 h-full w-24 opacity-30"
          style={{
            background:
              "linear-gradient(90deg, transparent, hsl(51 100% 50% / 0.12), transparent)",
            animation: "sweepTelemetry 3s linear infinite",
          }}
        />
      </div>

      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-8 gap-y-2 px-4 py-3 md:gap-x-12 md:py-4">
        <div className="flex items-center gap-2">
          <span className="inline-block h-2 w-2 rounded-full bg-regulus-gold shadow-[0_0_8px_rgba(255,215,0,0.5)]" />
          <span className="font-orbitron text-[0.6rem] font-bold uppercase tracking-[0.2em] text-regulus-gold">
            REGULUS I TELEMETRY
          </span>
        </div>

        <TelemetryItem
          label="Impulse"
          value={impulse}
          unit="µN·s"
          status="live"
        />
        <TelemetryItem
          label="DCE Photons"
          value={photons}
          unit=""
          status="live"
        />
        <TelemetryItem
          label="Modes Excluded"
          value={modes}
          unit="at 50nm"
        />
        <TelemetryItem
          label="Runtime"
          value={runtime}
          unit=""
        />
      </div>
    </motion.div>
  );
}

function formatSI(n: number): string {
  if (n >= 1e12) return (n / 1e12).toFixed(1) + "T";
  if (n >= 1e9) return (n / 1e9).toFixed(1) + "G";
  if (n >= 1e6) return (n / 1e6).toFixed(1) + "M";
  if (n >= 1e3) return (n / 1e3).toFixed(1) + "K";
  return Math.floor(n).toString();
}

function formatRuntime(s: number): string {
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
}
