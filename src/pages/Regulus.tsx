import { Component, Suspense, lazy, useState, useEffect, type ReactNode } from "react";
import PageSEO from "@/components/shared/PageSEO";

const RegulusScene = lazy(() => import("@/components/regulus/RegulusScene"));
import ReactorTelemetry from "@/components/regulus/ReactorTelemetry";
import RegulusHero from "@/components/regulus/RegulusHero";
import RegulusSection, { SectionTitle } from "@/components/regulus/RegulusSection";
import ChipCard from "@/components/regulus/ChipCard";
import CasimirCalculator from "@/components/regulus/CasimirCalculator";
import AppTile from "@/components/regulus/AppTile";
import ModuleShowcase from "@/components/regulus/ModuleShowcase";
import ChainOfCausality from "@/components/regulus/ChainOfCausality";
import VoidSimSummary from "@/components/regulus/VoidSimSummary";


import RegulusStickyNav from "@/components/regulus/RegulusStickyNav";
import GeometryPhysicsSandbox from "@/components/regulus/GeometryPhysicsSandbox";
import MissionConfigurator from "@/components/regulus/MissionConfigurator";
import { useCountUp } from "@/hooks/useCountUp";
import chipLayer1 from "@/assets/chip-layer-1.jpg";
import chipRegulus2 from "@/assets/chip-regulus-2.jpg";
import chipRegulus3 from "@/assets/chip-regulus-3.jpg";

const CHIPS = [
  {
    name: "REGULUS I",
    subtitle: "DARK-STAR",
    description:
      "180nm BCD silicon. Gradient Menger sponge fractal geometry with MEMS comb actuators. The fractal capacitance resonates with trace inductance at high frequency, generating intense internal reactive fields that couple to quantum vacuum fluctuations. Three outputs from one die: propellantless thrust for station-keeping, DCE energy harvesting for eclipse-period power, and coherent EM radiation from cavity resonance.",
    specs: [
      { label: "Process", value: "180nm BCD" },
      { label: "Material", value: "Strained Silicon" },
      { label: "Thrust", value: "5 uN / chip" },
      { label: "Power Out", value: "~10 mW / 100-tile" },
      { label: "EM Output", value: "THz coherent" },
      { label: "Package", value: "5mm QFN / BGA Tile" },
    ],
    status: "fab" as const,
    statusLabel: "FABRICATION READY",
    image: chipLayer1,
  },
  {
    name: "REGULUS II",
    subtitle: "DARK-TIDE",
    description:
      "14nm Nanoimprint Lithography on advanced ceramic with refractory metal electrodes. TPMS gyroid geometry creates omnidirectional Casimir cavities. Phonon-photon coupling converts waste heat directly into mechanical thrust - the chip gets colder as it accelerates. The same phononic architecture that enables endothermic thrust also rectifies broadband vacuum noise into DC power and emits steerable beams from the gyroid aperture.",
    specs: [
      { label: "Process", value: "14nm NIL" },
      { label: "Material", value: "Ceramic + Refractory" },
      { label: "Thrust", value: "mN range" },
      { label: "Power Out", value: "W-class harvesting" },
      { label: "EM Output", value: "GHz steerable beam" },
      { label: "Thermal", value: "Endothermic (cools)" },
    ],
    status: "dev" as const,
    statusLabel: "IN DEVELOPMENT",
    image: chipRegulus2,
  },
  {
    name: "REGULUS III",
    subtitle: "STAR-BREAKER",
    description:
      "5nm Atomic Layer Deposition on electro-optic crystal. Chiral Apollonian gasket geometry with Pockels effect modulation at extreme frequencies. Applied voltage shifts crystal refractive index, creating an effective mirror oscillating at near-light speed without physical motion. Broadband zero-point field harvesting across all three output channels at scale.",
    specs: [
      { label: "Process", value: "5nm ALD" },
      { label: "Material", value: "Electro-Optic Crystal" },
      { label: "Thrust", value: "N-kN range" },
      { label: "Power Out", value: "kW-class DCE" },
      { label: "EM Output", value: "Broadband PHz" },
      { label: "Coupling", value: "> Schwinger Limit" },
    ],
    status: "restricted" as const,
    statusLabel: "RESTRICTED",
    image: chipRegulus3,
  },
];

const APPLICATIONS = [
  {
    tier: "O1 REGULUS",
    name: "Propellantless Thrust",
    description:
      "A 100-chip BGA tile produces 500 uN of continuous drag compensation without propellant mass. Satellites maintain orbit indefinitely on solar power alone. ISP is infinite because there is no exhaust.",
    metric: "DELTA-V: UNLIMITED / ISP: INFINITE",
  },
  {
    tier: "O2 VOID CELL",
    name: "DCE Energy Harvesting",
    description:
      "LC reactive voltage rectified into DC power. Works in eclipse, lunar night, and deep space - anywhere solar panels go dark. A 100-chip tile delivers continuous power from a reservoir that never depletes.",
    metric: "POWER: ~10 mW / TILE / RANGE: UNLIMITED",
  },
  {
    tier: "O3 VOID BEAM",
    name: "Coherent EM Radiation",
    description:
      "Fractal cavity resonance emits steerable electromagnetic beams from the chip aperture. Communication, sensing, and radar without dedicated antenna hardware. THz from Regulus I, GHz steerable from Regulus II.",
    metric: "BAND: THz-GHz COHERENT / HARDWARE: ZERO ADDITIONAL",
  },
  {
    tier: "O4 VOID COOL",
    name: "Endothermic Cooling",
    description:
      "Phononic thermal diode converts waste heat into directed mechanical thrust. The chip temperature decreases during operation. Thermal energy becomes kinetic energy - thermodynamically consistent, practically revolutionary.",
    metric: "MODE: ENDOTHERMIC / THERMAL: SELF-COOLING",
  },
  {
    tier: "O5 VOID SENSE",
    name: "Vacuum Gradient Sensing",
    description:
      "Casimir force sensitivity to sub-nanometer gap changes enables acceleration sensing at resolutions unreachable by conventional MEMS accelerometers. The same geometry that produces thrust also measures it.",
    metric: "SENSITIVITY: d^-4 SCALING / DUAL-USE GEOMETRY",
  },
  {
    tier: "O6 VOID MIND",
    name: "Geometry-as-Logic",
    description:
      "The fractal shape performs phase calculation via resonance. No CPU required for core physics. Cavity width encodes computation the way neural network weights encode intelligence. Matter computing.",
    metric: "PARADIGM: MATTER COMPUTING / CPU: NONE REQUIRED",
  },
  {
    tier: "O7 STAR-BREAKER",
    name: "Spacetime Engineering",
    description:
      "At sufficient field densities the local metric tensor is perturbed measurably. Regulus III operating parameters approach the regime where vacuum structure itself becomes an engineering variable.",
    metric: "REGIME: METRIC PERTURBATION / STATUS: RESTRICTED",
  },
];

function AnimatedStat({ end, suffix, label }: { end: number; suffix: string; label: string }) {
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

class RegulusSceneErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <>
          <div className="fixed inset-0 z-0 bg-regulus-surface" aria-hidden="true" />
          <div
            role="alert"
            className="fixed bottom-4 left-4 z-[60] flex items-center gap-3 rounded-lg border border-regulus-gold/20 bg-black/85 px-4 py-3 text-sm text-regulus-text"
          >
            <span>3D visualization could not load.</span>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="font-semibold text-regulus-gold underline underline-offset-4"
            >
              Reload
            </button>
          </div>
        </>
      );
    }

    return this.props.children;
  }
}

const Regulus = () => {
  const [sceneReady, setSceneReady] = useState(false);

  useEffect(() => {
    // Defer 3D scene mount until after first paint for faster perceived load
    const id = requestAnimationFrame(() => {
      setTimeout(() => setSceneReady(true), 100);
    });
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    if (window.location.hash !== "#voidsim") return;
    const t = setTimeout(() => {
      const el = document.getElementById("voidsim");
      if (el) {
        const top = el.getBoundingClientRect().top + window.scrollY - 96;
        window.scrollTo({ top, behavior: "smooth" });
      }
    }, 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="scanline-overlay regulus-bg relative min-h-screen overflow-x-hidden pt-12 font-share-tech">
      <PageSEO
        title="Regulus - Solid-State Vacuum Thruster Architecture"
        description="Fractal Casimir geometry on silicon. Three chip generations from station-keeping to interstellar propulsion."
        path="/regulus"
      />
      {sceneReady ? (
        <RegulusSceneErrorBoundary>
          <Suspense fallback={<div className="fixed inset-0 bg-regulus-surface" />}>
            <RegulusScene />
          </Suspense>
        </RegulusSceneErrorBoundary>
      ) : (
        <div className="fixed inset-0 bg-regulus-surface" />
      )}

      <RegulusStickyNav />

      <div className="relative z-10">
        <ReactorTelemetry />
        <RegulusHero />

        {/* Animated Stats — below hero, above sticky nav content */}
        <div className="relative z-10 border-y border-regulus-gold/10 bg-[rgba(10,10,10,0.4)] backdrop-blur-md">
          <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-8 px-5 py-10 md:gap-16 md:py-14">
            <AnimatedStat end={7} suffix="" label="Product Outputs" />
            <AnimatedStat end={3} suffix="" label="Chip Generations" />
            <AnimatedStat end={180} suffix="nm" label="BCD Process" />
            <div className="text-center">
              <div className="font-orbitron text-2xl font-bold text-regulus-gold md:text-3xl">∞</div>
              <div className="mt-1 font-share-tech text-[0.65em] uppercase tracking-[0.15em] text-regulus-text-dim">ISP</div>
            </div>
          </div>
        </div>

        {/* Coupled geometry and mode study — positioned with top padding to clear sticky nav */}
        <div className="pt-24">
          <RegulusSection id="sandbox" glass={false}>
            <GeometryPhysicsSandbox />
          </RegulusSection>
        </div>

        {/* Architecture */}
        <RegulusSection id="architecture">
          <SectionTitle>ARCHITECTURE</SectionTitle>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {CHIPS.map((chip, i) => (
              <ChipCard key={chip.name} {...chip} index={i} />
            ))}
          </div>
        </RegulusSection>

        {/* Calculator */}
        <RegulusSection id="calculator" glass={false}>
          <CasimirCalculator />
        </RegulusSection>

        {/* Mission Configurator */}
        <RegulusSection id="mission" glass={false}>
          <MissionConfigurator />
        </RegulusSection>

        {/* Physics Modules */}
        <RegulusSection id="modules">
          <SectionTitle>PHYSICS MODULES</SectionTitle>
          <ModuleShowcase />
        </RegulusSection>

        {/* Chain of Causality */}
        <RegulusSection id="causality">
          <SectionTitle>CHAIN OF CAUSALITY</SectionTitle>
          <ChainOfCausality />
        </RegulusSection>

        {/* VoidSim, condensed */}
        <RegulusSection id="voidsim">
          <SectionTitle>SIMULATION</SectionTitle>
          <VoidSimSummary />
        </RegulusSection>


        {/* Product Outputs */}
        <RegulusSection id="deployment">
          <SectionTitle>SEVEN PRODUCT OUTPUTS</SectionTitle>
          <p className="mx-auto mb-10 max-w-3xl text-center font-share-tech text-sm leading-relaxed text-regulus-text-dim">
            One die. Seven simultaneous outputs. Each is a direct consequence of the same vacuum coupling physics - not separate mechanisms bolted on. The geometry produces all seven because it cannot choose to produce only one.
          </p>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {APPLICATIONS.map((app, i) => (
              <AppTile key={app.name} {...app} index={i} />
            ))}
          </div>
        </RegulusSection>

        {/* Footer */}
        <footer className="relative z-10 border-t border-regulus-gold/10 py-10 text-center">
          <div className="text-xs tracking-[0.15em] text-regulus-text-dim/40">
            © 2026 Kunstrike Holdings. All rights reserved.
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Regulus;
