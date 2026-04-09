import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import chipLayer1 from "@/assets/chip-layer-1.jpg";
import chipLayer2 from "@/assets/chip-layer-2.jpg";
import chipExploded from "@/assets/chip-exploded.jpg";
import Starfield from "@/components/landing/Starfield";
import WaitlistForm from "@/components/landing/WaitlistForm";
import LivePhysicsHUD from "@/components/landing/LivePhysicsHUD";
import PageSEO from "@/components/shared/PageSEO";

const chipShowcase = [
  {
    src: chipLayer1,
    alt: "Menger sponge fractal die - top-down view of gold metal layer on silicon substrate",
    label: "REGULUS I - FRACTAL DIE",
    caption: "Gradient Menger sponge on 180nm BCD silicon. Fractal tiling with engineered resonance.",
  },
  {
    src: chipLayer2,
    alt: "Cross-section of stacked Menger sponge metal layers with vias on copper substrate",
    label: "LAYER STACK - CROSS SECTION",
    caption: "Gold fractal capacitor array over copper interconnects. Engineered Casimir cavities.",
  },
  {
    src: chipExploded,
    alt: "Exploded view of chip metal layers showing fractal geometry at each level",
    label: "EXPLODED LAYER VIEW",
    caption: "Substrate -> Metal 1 -> Oxide -> Fractal Top Metal. Each layer serves dual electrical and geometric purpose.",
  },
];

const Landing = () => {
  return (
    <div className="scanline-overlay relative min-h-screen overflow-hidden bg-regulus-surface font-share-tech">
      <PageSEO
        title="Kunstrike Void - Propulsion Through Geometry"
        description="Solid-state vacuum thruster architecture and thrust-aware EDA. No propellant. No expiry. Geometry is the engine."
        path="/"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Kunstrike",
          url: "https://kunstrike-void.lovable.app",
          description: "Solid-state vacuum thruster architecture and thrust-aware electronic design automation.",
        }}
      />
      {/* Hero Section */}
      <section className="relative flex min-h-screen flex-col items-center justify-center pt-20 md:pt-16">
        {/* Starfield background */}
        <Starfield />

        {/* Background image */}
        <div className="absolute inset-0 opacity-[0.05]">
          <img src={chipExploded} alt="" className="h-full w-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-regulus-surface/40 via-regulus-surface/70 to-regulus-surface" />

        <div className="relative z-10 mx-auto max-w-5xl px-5 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-4 text-xs uppercase tracking-[0.3em] text-regulus-copper-trace sm:text-sm"
          >
            Kunstrike Void
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="gold-gradient-text mb-6 font-orbitron text-3xl font-black tracking-wider drop-shadow-[0_0_40px_rgba(255,215,0,0.3)] sm:text-5xl md:text-7xl"
          >
            Propulsion Through Geometry
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mx-auto mb-10 max-w-2xl px-2 text-xs leading-relaxed text-regulus-text-dim sm:text-sm md:mb-14 md:text-base"
          >
            From station-keeping to interstellar. Solid-state vacuum thruster architecture
            and thrust-aware electronic design automation. No propellant. No expiry. Geometry is the engine.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center sm:gap-6 md:gap-8"
          >
            <Link
              to="/voidsim"
              className="group flex w-full items-center justify-center gap-3 border border-regulus-via/40 bg-regulus-via/5 px-8 py-4 font-orbitron text-xs font-bold uppercase tracking-[0.15em] text-regulus-via transition-all duration-300 hover:-translate-y-1 hover:bg-regulus-via hover:text-regulus-surface hover:shadow-[0_0_30px_rgba(70,130,180,0.3)] sm:w-auto sm:px-12 sm:py-5 sm:text-sm"
            >
              {"VoidSim -> EDA"}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>

            <Link
              to="/regulus"
              className="group flex w-full items-center justify-center gap-3 border border-regulus-gold-dim bg-regulus-gold/5 px-8 py-4 font-orbitron text-xs font-bold uppercase tracking-[0.15em] text-regulus-gold transition-all duration-300 hover:-translate-y-1 hover:bg-regulus-gold hover:text-regulus-surface hover:shadow-[0_0_30px_rgba(255,215,0,0.3)] sm:w-auto sm:px-12 sm:py-5 sm:text-sm"
            >
              {"Regulus -> Thrusters"}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>

          {/* Live physics counters */}
          <div className="mt-10 md:mt-14">
            <LivePhysicsHUD />
          </div>

          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="mt-8 flex flex-col items-center gap-2 md:mt-12"
          >
            <span className="text-[0.6em] uppercase tracking-[0.2em] text-regulus-text-dim/40">
              Scroll to explore
            </span>
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="h-6 w-3 rounded-full border border-regulus-gold-dim/30"
            >
              <div className="mx-auto mt-1 h-1.5 w-0.5 rounded-full bg-regulus-gold/50" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Chip Showcase Section */}
      <section className="relative z-10 px-5 py-16 md:py-32">
        <div className="mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12 text-center md:mb-16"
          >
            <h2 className="mb-4 font-orbitron text-xl tracking-[0.12em] text-regulus-gold sm:text-2xl md:text-3xl">
              THE SILICON
            </h2>
            <span className="mx-auto block h-0.5 w-12 bg-regulus-copper" />
            <p className="mx-auto mt-5 max-w-xl px-2 text-xs text-regulus-text-dim sm:text-sm">
              Fractal geometry etched into metal layers. Each recursion level multiplies active surface area,
              amplifying Casimir force coupling to quantum vacuum fluctuations.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:gap-8 lg:grid-cols-3">
            {chipShowcase.map((chip, i) => (
              <motion.div
                key={chip.label}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="group"
              >
                <div className="relative overflow-hidden border border-regulus-copper/20 bg-[rgba(10,10,10,0.6)] backdrop-blur-sm silver-edge transition-all duration-400 hover:border-regulus-gold/40 hover:shadow-[0_10px_40px_rgba(255,215,0,0.08)]">
                  {/* Solder pad corners */}
                  <div className="absolute left-2 top-2 z-10 h-3 w-3 border-l-2 border-t-2 border-regulus-copper/40 transition-all duration-300 group-hover:h-4 group-hover:w-4 group-hover:border-regulus-gold" />
                  <div className="absolute bottom-2 right-2 z-10 h-3 w-3 border-b-2 border-r-2 border-regulus-copper/40 transition-all duration-300 group-hover:h-4 group-hover:w-4 group-hover:border-regulus-gold" />

                  <div className="overflow-hidden">
                    <img
                      src={chip.src}
                      alt={chip.alt}
                      loading="lazy"
                      className="aspect-square w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4 md:p-5">
                    <div className="mb-2 font-orbitron text-[0.6em] tracking-[0.15em] text-regulus-copper sm:text-[0.65em]">
                      {chip.label}
                    </div>
                    <p className="text-[0.7rem] leading-relaxed text-regulus-text-dim sm:text-xs">
                      {chip.caption}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* CTA below showcase */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 text-center md:mt-16"
          >
            <Link
              to="/regulus"
              className="group inline-flex items-center gap-3 border border-regulus-gold-dim bg-regulus-gold/5 px-8 py-3 font-orbitron text-[0.65rem] font-bold uppercase tracking-[0.2em] text-regulus-gold transition-all duration-300 hover:-translate-y-1 hover:bg-regulus-gold hover:text-regulus-surface hover:shadow-[0_0_30px_rgba(255,215,0,0.3)] sm:px-10 sm:py-4 sm:text-xs"
            >
              View Full Architecture
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="relative z-10 border-y border-regulus-silver-dim/15 bg-[rgba(10,10,10,0.4)] backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-6 px-5 py-8 sm:gap-8 md:gap-16 md:py-14">
          {[
            { value: "5 µN", label: "Per Chip Thrust" },
            { value: "∞", label: "ISP" },
            { value: "180nm", label: "BCD Process" },
            { value: "3", label: "Chip Generations" },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <div className="font-orbitron text-xl font-bold text-regulus-gold sm:text-2xl md:text-3xl">
                {stat.value}
              </div>
              <div className="mt-1 text-[0.6em] uppercase tracking-[0.15em] text-regulus-text-dim sm:text-[0.65em]">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Waitlist */}
      <WaitlistForm />

      {/* Footer */}
      <footer className="relative z-10 py-10 text-center md:py-12">
        <div className="text-[0.65rem] tracking-[0.15em] text-regulus-text-dim/40 sm:text-xs">
          © 2026 Kunstrike Holdings. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default Landing;
