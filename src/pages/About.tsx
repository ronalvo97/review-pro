import { motion } from "framer-motion";
import { MapPin, Mail, ExternalLink } from "lucide-react";
import PageSEO from "@/components/shared/PageSEO";

const milestones = [
  { year: "2023", event: "First-principles Casimir force modeling begins" },
  { year: "2024", event: "VoidSim EDA reaches 100K+ lines of code" },
  { year: "2024", event: "Regulus I geometry validated through SPICE transient simulation" },
  { year: "2025", event: "Three chip generations architected: DARK-STAR, DARK-TIDE, STAR-BREAKER" },
  { year: "2025", event: "Full RTL-to-GDSII pipeline operational with thrust-aware DRC" },
  { year: "2026", event: "Regulus I fabrication-ready on 180nm BCD process" },
];

const expertise = [
  "Semiconductor Design",
  "Quantum Vacuum Physics",
  "MEMS Engineering",
  "EDA Development",
  "SPICE Simulation",
  "RTL-to-GDSII",
];

const About = () => {
  return (
    <div className="scanline-overlay regulus-bg relative min-h-screen overflow-x-hidden pt-20 font-share-tech">
      <PageSEO
        title="About Kunstrike - The Engineer Behind the Geometry"
        description="One engineer. Full-stack semiconductor design from vacuum physics to GDSII layout. Based in Eldoret, Kenya."
        path="/about"
      />

      {/* Hero */}
      <section className="relative z-10 px-5 py-16 md:py-24">
        <div className="mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="glass-panel silver-edge relative overflow-hidden px-8 py-14 md:px-16"
          >
            {/* Silver accent scan */}
            <div
              className="pointer-events-none absolute left-[-100%] top-0 h-full w-1/2"
              style={{
                background: "linear-gradient(90deg, transparent, hsl(220 12% 65% / 0.08), transparent)",
                animation: "scanHero 5s linear infinite",
              }}
            />

            {/* Initials */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mx-auto mb-6 flex h-24 w-24 items-center justify-center border border-regulus-silver-edge/40 bg-regulus-silver/5"
            >
              <span className="silver-gradient-text font-orbitron text-3xl font-black">AO</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mb-2 font-orbitron text-3xl tracking-[0.12em] text-regulus-gold md:text-4xl"
            >
              Alvin Ochieng
            </motion.h1>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mb-6 flex items-center justify-center gap-2 text-regulus-silver-edge"
            >
              <MapPin className="h-3.5 w-3.5" />
              <span className="font-share-tech text-sm tracking-[0.1em]">Eldoret, Kenya</span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="mx-auto max-w-2xl text-sm leading-relaxed text-regulus-text-dim md:text-base"
            >
              Building propulsion at the intersection of geometry and vacuum physics.
              From GDSII layout to quantum thrust vector, the entire pipeline, one engineer.
              Regulus proves that breakthroughs in fundamental physics don't require billion-dollar
              labs. They require the right geometry.
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="mt-8 flex flex-wrap items-center justify-center gap-3"
            >
              {expertise.map((tag) => (
                <span
                  key={tag}
                  className="border border-regulus-silver-dim/20 bg-regulus-silver/5 px-4 py-1.5 font-share-tech text-[0.65em] tracking-[0.1em] text-regulus-silver-edge"
                >
                  {tag}
                </span>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Timeline */}
      <section className="relative z-10 px-5 py-12 md:py-20">
        <div className="mx-auto max-w-3xl">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative mb-14 text-center font-orbitron text-2xl tracking-[0.12em] text-regulus-gold md:text-3xl"
          >
            TIMELINE
            <span className="mx-auto mt-5 block h-0.5 w-16 bg-regulus-silver-edge" />
          </motion.h2>

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-regulus-silver-edge/40 via-regulus-gold/20 to-transparent md:left-1/2" />

            {milestones.map((m, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`relative mb-8 pl-12 md:w-1/2 md:pl-0 ${
                  i % 2 === 0 ? "md:pr-12 md:text-right" : "md:ml-auto md:pl-12"
                }`}
              >
                {/* Node dot */}
                <div className="absolute left-2.5 top-1 h-3 w-3 border border-regulus-silver-edge bg-regulus-silver/20 md:left-auto md:right-auto"
                  style={{
                    ...(i % 2 === 0
                      ? { right: "-6.5px", left: "auto" }
                      : { left: "-6.5px" }),
                    ...( typeof window !== 'undefined' && window.innerWidth < 768 ? { left: "6.5px", right: "auto" } : {}),
                  }}
                />
                <div className="glass-panel silver-edge p-5">
                  <div className="mb-1 font-orbitron text-xs tracking-[0.15em] text-regulus-silver-bright">
                    {m.year}
                  </div>
                  <div className="text-sm text-regulus-text-dim">{m.event}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission statement */}
      <section className="relative z-10 px-5 py-12 md:py-20">
        <div className="mx-auto max-w-3xl">
          <div className="glass-panel silver-edge p-10 text-center md:p-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="mb-6 font-orbitron text-xl tracking-[0.12em] text-regulus-gold md:text-2xl">
                THE MISSION
              </h2>
              <p className="mx-auto max-w-xl text-sm leading-relaxed text-regulus-text-dim md:text-base">
                Eliminate the propellant bottleneck that constrains every spacecraft ever launched.
                Replace expendable mass with permanent geometry. Make the vacuum itself the working medium.
              </p>
              <div className="mt-8 inline-block border border-regulus-silver-dim/30 bg-regulus-silver/5 px-6 py-2 font-orbitron text-xs tracking-[0.2em] text-regulus-silver-edge">
                GEOMETRY IS THE ENGINE
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="relative z-10 px-5 py-12 md:py-20">
        <div className="mx-auto max-w-xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col items-center gap-4"
          >
            <a
              href="mailto:alvinomeda97@gmail.com"
              className="group flex items-center gap-2 text-regulus-silver-edge transition-colors hover:text-regulus-gold"
            >
              <Mail className="h-4 w-4" />
              <span className="font-share-tech text-sm tracking-wide">alvinomeda97@gmail.com</span>
            </a>
            <div className="flex gap-6">
              <a
                href="https://x.com/Alvinochi97"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-regulus-silver-dim transition-colors hover:text-regulus-silver-bright"
              >
                <ExternalLink className="h-3 w-3" />
                <span className="font-share-tech text-xs tracking-wide">@Alvinochi97</span>
              </a>
              <a
                href="https://linkedin.com/in/alvinochieng97"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-regulus-silver-dim transition-colors hover:text-regulus-silver-bright"
              >
                <ExternalLink className="h-3 w-3" />
                <span className="font-share-tech text-xs tracking-wide">LinkedIn</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-regulus-silver-dim/10 py-10 text-center">
        <div className="text-xs tracking-[0.15em] text-regulus-text-dim/40">
          © 2026 Kunstrike Holdings. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default About;
