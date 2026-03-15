import { Suspense } from "react";
import RegulusScene from "@/components/regulus/RegulusScene";
import RegulusHero from "@/components/regulus/RegulusHero";
import RegulusSection, { SectionTitle } from "@/components/regulus/RegulusSection";
import ChipCard from "@/components/regulus/ChipCard";
import CasimirCalculator from "@/components/regulus/CasimirCalculator";
import AppTile from "@/components/regulus/AppTile";
import ModuleShowcase from "@/components/regulus/ModuleShowcase";
import ChainOfCausality from "@/components/regulus/ChainOfCausality";
import FAQSection from "@/components/regulus/FAQSection";
import FounderSection from "@/components/regulus/FounderSection";
import WaitlistSection from "@/components/regulus/WaitlistSection";
import RegulusFooter from "@/components/regulus/RegulusFooter";
import NarrativeBridge from "@/components/regulus/NarrativeBridge";
import RegulusStickyNav from "@/components/regulus/RegulusStickyNav";
import { useCountUp } from "@/hooks/useCountUp";
import chipLayer1 from "@/assets/chip-layer-1.jpg";
import chipRegulus2 from "@/assets/chip-regulus-2.jpg";
import chipRegulus3 from "@/assets/chip-regulus-3.jpg";

const CHIPS = [
  {
    name: "REGULUS I",
    subtitle: "STATION KEEPER",
    description:
      "180nm BCD silicon. Gradient Menger sponge fractal geometry with MEMS comb actuators driven at 100V. The fractal capacitance of 1.2 uF resonates with sub-picoHenry trace inductance at 10 GHz, generating 24.5 kV internal reactive fields that couple to quantum vacuum fluctuations. Three outputs from one die: propellantless thrust for station-keeping, DCE energy harvesting for eclipse-period power, and coherent THz radiation from cavity resonance.",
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
    subtitle: "ORBITAL HAULER",
    description:
      "14nm Nanoimprint Lithography on Si3N4 ceramic with Mo electrodes. TPMS gyroid geometry creates omnidirectional Casimir cavities. Phonon-photon coupling converts waste heat directly into mechanical thrust - the chip gets colder as it accelerates. The same phononic architecture that enables endothermic thrust also rectifies broadband vacuum noise into DC power and emits steerable GHz beams from the gyroid aperture.",
    specs: [
      { label: "Process", value: "14nm NIL" },
      { label: "Material", value: "Si3N4 + Mo" },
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
    subtitle: "METRIC DRIVE",
    description:
      "5nm Atomic Layer Deposition on Lithium Niobate. Chiral Apollonian gasket geometry with Pockels effect modulation at Petahertz frequencies. Applied voltage shifts the crystal refractive index, creating an effective mirror oscillating at near-light speed without physical motion. Broadband zero-point field harvesting across all three output channels at scale.",
    specs: [
      { label: "Process", value: "5nm ALD" },
      { label: "Material", value: "Thin-Film LiNbO3" },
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
    tier: "REGULUS I CLASS",
    name: "Orbital Station-Keeping",
    description:
      "A 100-chip BGA tile produces 500 µN of continuous drag compensation without propellant mass. Satellites maintain orbit indefinitely on solar power alone.",
    metric: "DELTA-V: UNLIMITED • ISP: ∞",
  },
  {
    tier: "REGULUS I CLASS",
    name: "Constellation Maintenance",
    description:
      "Each satellite in a 10,000-unit constellation carries a single Regulus tile. Autonomous drag makeup eliminates the 3-year replacement cycle.",
    metric: "REPLACEMENT COST: $0 • LIFESPAN: STRUCTURAL",
  },
  {
    tier: "REGULUS II CLASS",
    name: "Deep Space Transfer",
    description:
      "Millinewton-class thrust from gyroid arrays enables continuous acceleration trajectories. A 10-panel spacecraft reaches Mars transfer velocity in 14 days.",
    metric: "MARS TRANSIT: 14 DAYS • FUEL MASS: 0 kg",
  },
  {
    tier: "REGULUS II CLASS",
    name: "Orbital Manufacturing",
    description:
      "Space factories require continuous position correction against atmospheric drag and solar radiation pressure. Regulus II arrays provide persistent millinewton-level thrust.",
    metric: "CORRECTION: CONTINUOUS • DOWNTIME: ZERO",
  },
  {
    tier: "REGULUS III CLASS",
    name: "Interplanetary Cargo",
    description:
      "Kilonewton-scale thrust from chiral LiNbO₃ arrays moves tonnage between planetary bodies without chemical propellant.",
    metric: "THRUST: kN CLASS • MECHANISM: DCE + POCKELS",
  },
  {
    tier: "REGULUS III CLASS",
    name: "Gravitational Research",
    description:
      "Regulus III arrays operating near the Schwinger limit produce measurable spacetime metric perturbations. Laboratory-scale gravity gradient generation.",
    metric: "FIELD: > 1.3×10¹⁸ V/m • REGIME: POST-SCHWINGER",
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

const Regulus = () => {
  return (
    <div className="scanline-overlay regulus-bg relative min-h-screen overflow-x-hidden pt-12 font-share-tech">
      <Suspense fallback={<div className="fixed inset-0 bg-regulus-surface" />}>
        <RegulusScene />
      </Suspense>

      <RegulusStickyNav />

      <div className="relative z-10">
        <RegulusHero />

        {/* Animated Stats */}
        <div className="relative z-10 border-y border-regulus-gold/10 bg-[rgba(10,10,10,0.4)] backdrop-blur-md">
          <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-8 px-5 py-10 md:gap-16 md:py-14">
            <AnimatedStat end={5} suffix=" µN" label="Per Chip Thrust" />
            <div className="text-center">
              <div className="font-orbitron text-2xl font-bold text-regulus-gold md:text-3xl">∞</div>
              <div className="mt-1 font-share-tech text-[0.65em] uppercase tracking-[0.15em] text-regulus-text-dim">ISP</div>
            </div>
            <AnimatedStat end={180} suffix="nm" label="BCD Process" />
            <AnimatedStat end={10} suffix=" GHz" label="Drive Frequency" />
            <AnimatedStat end={10000} suffix="" label="Quality Factor" />
          </div>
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

        {/* Deployment */}
        <RegulusSection>
          <SectionTitle>DEPLOYMENT</SectionTitle>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {APPLICATIONS.map((app, i) => (
              <AppTile key={app.name} {...app} index={i} />
            ))}
          </div>
        </RegulusSection>

        {/* FAQ */}
        <RegulusSection>
          <SectionTitle>FREQUENTLY ASKED</SectionTitle>
          <FAQSection />
        </RegulusSection>

        {/* Founder */}
        <RegulusSection>
          <SectionTitle>FOUNDER</SectionTitle>
          <FounderSection />
        </RegulusSection>

        {/* Waitlist */}
        <RegulusSection>
          <WaitlistSection />
        </RegulusSection>

        <NarrativeBridge />
        <RegulusFooter />
      </div>
    </div>
  );
};

export default Regulus;
