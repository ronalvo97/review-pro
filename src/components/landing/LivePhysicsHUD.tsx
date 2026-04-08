import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

/**
 * Landing page live physics HUD - creates urgency & engagement above the fold.
 * Shows a ticking thrust accumulator and reactor cycle counter.
 */

const TICK_MS = 60;
const THRUST_PER_SEC = 5; // µN continuous per chip
const CYCLES_PER_SEC = 1.2e9; // ~1.2 GHz LC resonance

export default function LivePhysicsHUD() {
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

  const thrust = (THRUST_PER_SEC * elapsed).toFixed(1);
  const cycles = formatSI(CYCLES_PER_SEC * elapsed);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.2, duration: 0.8 }}
      className="flex items-center justify-center gap-6 sm:gap-10"
    >
      <HUDCell label="CUMULATIVE THRUST" value={thrust} unit="µN·s" live />
      <div className="h-6 w-px bg-regulus-gold/20" />
      <HUDCell label="REACTOR CYCLES" value={cycles} unit="" live />
      <div className="hidden h-6 w-px bg-regulus-gold/20 sm:block" />
      <div className="hidden sm:block">
        <HUDCell label="ISP" value="∞" unit="" />
      </div>
    </motion.div>
  );
}

function HUDCell({
  label,
  value,
  unit,
  live,
}: {
  label: string;
  value: string;
  unit: string;
  live?: boolean;
}) {
  return (
    <div className="text-center">
      <div className="flex items-center justify-center gap-1.5">
        {live && (
          <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-green-500 shadow-[0_0_6px_rgba(34,197,94,0.6)]" />
        )}
        <span className="font-orbitron text-base font-bold tabular-nums text-regulus-gold sm:text-lg md:text-xl">
          {value}
        </span>
        {unit && (
          <span className="font-share-tech text-[0.55rem] uppercase text-regulus-copper-trace">
            {unit}
          </span>
        )}
      </div>
      <div className="mt-0.5 font-share-tech text-[0.5rem] uppercase tracking-[0.15em] text-regulus-text-dim sm:text-[0.55rem]">
        {label}
      </div>
    </div>
  );
}

function formatSI(n: number): string {
  if (n >= 1e15) return (n / 1e15).toFixed(1) + "P";
  if (n >= 1e12) return (n / 1e12).toFixed(1) + "T";
  if (n >= 1e9) return (n / 1e9).toFixed(1) + "G";
  if (n >= 1e6) return (n / 1e6).toFixed(1) + "M";
  if (n >= 1e3) return (n / 1e3).toFixed(1) + "K";
  return Math.floor(n).toString();
}
