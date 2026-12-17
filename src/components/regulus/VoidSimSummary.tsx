import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Cpu, GitBranch, Gauge, ShieldCheck } from "lucide-react";
import imgLayeredChip from "@/assets/voidsim/layered-chip-preview.png.asset.json";
import imgTelemetryTraces from "@/assets/voidsim/telemetry-preview.png.asset.json";

const PILLARS = [
  {
    icon: <GitBranch className="h-5 w-5" />,
    title: "Geometry In, Physics Out",
    body: "Real GDSII layouts are parsed polygon by polygon. Every downstream number is derived from that geometry, never from a fitted constant.",
  },
  {
    icon: <Cpu className="h-5 w-5" />,
    title: "Electromechanical Analog",
    body: "Cavity behaviour is translated into a circuit analog and solved with industry-standard transient simulation, so force, mass and damping obey ordinary engineering math.",
  },
  {
    icon: <Gauge className="h-5 w-5" />,
    title: "Multi-Channel Telemetry",
    body: "Thrust, spectrum, noise floor, efficiency, spatial distribution, coherence, thermal and mission profile are reported as one coherent observability stack.",
  },
  {
    icon: <ShieldCheck className="h-5 w-5" />,
    title: "Adversarial Validation",
    body: "The tool is built to break designs. Known systematic error sources are predicted and ranked against the signal before any hardware is committed.",
  },
];

const CHAIN = [
  { step: "01", title: "Geometry to Surface Area", detail: "Layout polygons define physical boundaries; recursive subdivision amplifies effective electromagnetic area far beyond the flat footprint." },
  { step: "02", title: "Surface Area to Capacitance", detail: "That amplified area sets an effective capacitance the vacuum field responds to as though the surface were physically present." },
  { step: "03", title: "Capacitance to Resonance", detail: "Cavity capacitance and trace inductance form the resonant tank that defines the operating frequency and impedance to vacuum fluctuations." },
  { step: "04", title: "Resonance to Vacuum Modulation", detail: "The cavity permits a selected set of zero-point modes and suppresses the rest, producing an asymmetric radiation pressure." },
  { step: "05", title: "Modulation to Casimir Force", detail: "The permitted-mode asymmetry resolves into a net Casimir force whose steep dependence on gap distance dominates the design space." },
  { step: "06", title: "Force to Thrust Vector", detail: "A graded fractal density across the die breaks symmetry, so the vector sum of cavity forces becomes directional, stackable thrust." },
];

const VISUALS = [
  { src: imgLayeredChip.url, alt: "Exploded layered view of a chip design", caption: "Layered chip assembly", fit: "contain" },
  { src: imgTelemetryTraces.url, alt: "Three telemetry traces from the VoidSim workspace", caption: "Multi-channel telemetry", fit: "cover" },
];

const VoidSimSummary = () => {
  return (
    <div className="relative">
      <div className="mb-10 text-center">
        <div className="mx-auto mb-5 inline-flex items-center gap-2 border border-regulus-silver-dim/30 bg-regulus-silver-dim/5 px-4 py-1.5">
          <Cpu className="h-3.5 w-3.5 text-regulus-silver-bright" />
          <span className="font-share-tech text-[0.65rem] uppercase tracking-[0.2em] text-regulus-silver-bright">
            Validation Engine
          </span>
        </div>
        <h3 className="font-orbitron text-xl tracking-[0.12em] text-regulus-gold md:text-2xl">
          VOIDSIM, THE THRUST-AWARE EDA
        </h3>
        <p className="mx-auto mt-5 max-w-3xl font-share-tech text-sm leading-relaxed text-regulus-text-dim">
          Regulus is not a rendering. Every claim on this page is produced by VoidSim, an in-house
          electronic design automation platform that reads the actual chip layout, runs circuit,
          electromagnetic and thermal solvers against it, and reports failures as readily as successes.
          The chip is the claim. VoidSim is the proof.
        </p>
      </div>

      {/* Visual evidence, placed upfront */}
      <div className="mb-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {VISUALS.map(({ src, alt, caption, fit }, i) => (
          <motion.figure
            key={caption}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: i * 0.08 }}
            className="overflow-hidden border border-regulus-silver-dim/25 bg-regulus-surface transition-colors duration-300 hover:border-regulus-gold/40"
          >
            <div className="aspect-[4/3]">
              <img src={src} alt={alt} loading="lazy" decoding="async" className={`h-full w-full ${fit === "contain" ? "object-contain" : "object-cover"}`} />
            </div>
            <figcaption className="border-t border-regulus-silver-dim/15 px-4 py-3 text-center font-share-tech text-[0.68em] tracking-[0.08em] text-regulus-text-dim">
              {caption}
            </figcaption>
          </motion.figure>
        ))}
      </div>

      {/* Pillars */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {PILLARS.map((p, i) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="border border-regulus-copper/20 bg-[rgba(12,12,12,0.7)] p-5 backdrop-blur-md transition-colors duration-300 hover:border-regulus-gold/40"
            style={{ borderRadius: "2px" }}
          >
            <div className="mb-3 flex h-9 w-9 items-center justify-center border border-regulus-gold/30 bg-regulus-gold/5 text-regulus-gold" style={{ borderRadius: "2px" }}>
              {p.icon}
            </div>
            <h4 className="font-orbitron text-xs tracking-[0.12em] text-regulus-gold">{p.title}</h4>
            <p className="mt-2 font-share-tech text-[0.78em] leading-relaxed text-regulus-text-dim">{p.body}</p>
          </motion.div>
        ))}
      </div>

      {/* Chain of causality, EDA core */}
      <div className="mt-12">
        <div className="mb-6 text-center font-orbitron text-[0.65em] tracking-[0.2em] text-regulus-copper-trace">
          THE EDA CHAIN OF CAUSALITY
        </div>
        <div className="mx-auto max-w-3xl space-y-4">
          {CHAIN.map(({ step, title, detail }, i) => (
            <motion.div
              key={step}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: i * 0.06 }}
              className="flex gap-4 border border-regulus-copper/15 bg-[rgba(12,12,12,0.6)] p-4 backdrop-blur-md"
              style={{ borderRadius: "2px" }}
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center border border-regulus-gold/30 bg-regulus-gold/5 font-orbitron text-[0.7em] text-regulus-gold" style={{ borderRadius: "2px" }}>
                {step}
              </div>
              <div>
                <h4 className="font-orbitron text-[0.72em] tracking-[0.1em] text-regulus-gold">{title}</h4>
                <p className="mt-1 font-share-tech text-[0.78em] leading-relaxed text-regulus-text-dim">{detail}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Engagement */}
      <div className="mt-12 border border-regulus-gold/25 bg-[rgba(12,12,12,0.7)] p-8 text-center backdrop-blur-md" style={{ borderRadius: "2px" }}>
        <div className="font-orbitron text-[0.7em] tracking-[0.2em] text-regulus-gold">
          THE DEEP TECHNICAL LAYER IS NOT PUBLIC
        </div>
        <p className="mx-auto mt-3 max-w-2xl font-share-tech text-[0.8em] leading-relaxed text-regulus-text-dim">
          Solver internals, geometry parameters and validated result sets sit behind our IP boundary.
          Serious partners, investors and foundry contacts get a guided walkthrough of the full pipeline
          under mutual confidentiality.
        </p>
        <Link
          to="/about"
          className="group mt-6 inline-flex items-center gap-3 border-2 border-regulus-gold bg-regulus-gold/5 px-8 py-3.5 font-orbitron text-xs font-bold tracking-[0.15em] text-regulus-gold transition-all duration-300 hover:-translate-y-0.5 hover:bg-regulus-gold hover:text-regulus-surface hover:shadow-[0_0_30px_rgba(255,215,0,0.25)]"
        >
          REQUEST A TECHNICAL BRIEFING
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </div>
  );
};

export default VoidSimSummary;
