import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, ExternalLink, Send, Loader2 } from "lucide-react";
import { toast } from "sonner";
import PageSEO from "@/components/shared/PageSEO";
import FAQSection from "@/components/regulus/FAQSection";
import { submitWaitlist } from "@/lib/waitlist";

const About = () => {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || loading) return;
    setLoading(true);
    try {
      await submitWaitlist(email, "about", name);
      toast.success("You're on the list. We'll be in touch.", {
        style: { background: "#111", color: "#FFD700", border: "1px solid rgba(255,215,0,0.2)" },
      });
      setEmail("");
      setName("");
    } catch {
      toast.error("Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="scanline-overlay regulus-bg relative min-h-screen overflow-x-hidden pt-20 font-share-tech">
      <PageSEO
        title="About Kunstrike Void - Propulsion Through Geometry"
        description="Solid-state vacuum thruster architecture. From GDSII layout to quantum thrust vector. Two products: Regulus thrusters and VoidSim EDA."
        path="/about"
      />

      {/* Mission Hero */}
      <section className="relative z-10 px-5 py-16 md:py-24">
        <div className="mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="glass-panel silver-edge relative overflow-hidden px-8 py-14 md:px-16"
          >
            <div
              className="pointer-events-none absolute left-[-100%] top-0 h-full w-1/2"
              style={{
                background: "linear-gradient(90deg, transparent, hsl(220 12% 65% / 0.08), transparent)",
                animation: "scanHero 5s linear infinite",
              }}
            />

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mb-4 font-orbitron text-3xl tracking-[0.12em] text-regulus-gold md:text-4xl"
            >
              KUNSTRIKE VOID
              <span className="sr-only">: Propulsion Through Geometry</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="mb-8 font-orbitron text-xs tracking-[0.2em] text-regulus-silver-edge"
            >
              PROPULSION THROUGH GEOMETRY
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mx-auto max-w-2xl text-sm leading-relaxed text-regulus-text-dim md:text-base"
            >
              Kunstrike Void develops solid-state vacuum thruster architecture and thrust-aware electronic 
              design automation. Two core products: <span className="text-regulus-gold">Regulus</span>, a family 
              of fractal Casimir chips that generate propellantless thrust from geometry alone, and{" "}
              <span className="text-regulus-via">VoidSim</span>, the world's first EDA tool that computes 
              thrust, thermal, and mission profiles directly from GDSII layout files.
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="mt-8 inline-block border border-regulus-silver-dim/30 bg-regulus-silver/5 px-6 py-2 font-orbitron text-xs tracking-[0.2em] text-regulus-silver-edge"
            >
              GEOMETRY IS THE ENGINE
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* What We Build */}
      <section className="relative z-10 px-5 py-12 md:py-20">
        <div className="mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="mb-8 text-center font-orbitron text-xl tracking-[0.12em] text-regulus-gold md:text-2xl">
              WHAT WE BUILD
            </h2>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {/* Regulus */}
              <div className="glass-panel silver-edge p-8">
                <div className="mb-3 font-orbitron text-sm tracking-[0.15em] text-regulus-gold">REGULUS</div>
                <div className="mb-4 text-[0.65rem] uppercase tracking-[0.15em] text-regulus-copper-trace">
                  Solid-State Vacuum Thrusters
                </div>
                <p className="text-sm leading-relaxed text-regulus-text-dim">
                  Three generations of fractal Casimir chips fabricated on standard silicon processes. 
                  No propellant, no moving parts, no expiry. Seven simultaneous outputs from one die: 
                  thrust, power, radiation, cooling, sensing, computation, and spacetime engineering.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {["180nm BCD", "14nm NIL", "5nm ALD"].map((t) => (
                    <span key={t} className="border border-regulus-gold/20 bg-regulus-gold/5 px-2 py-0.5 text-[0.6rem] tracking-wider text-regulus-gold/80">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* VoidSim */}
              <div className="glass-panel silver-edge p-8">
                <div className="mb-3 font-orbitron text-sm tracking-[0.15em] text-regulus-via">VOIDSIM</div>
                <div className="mb-4 text-[0.65rem] uppercase tracking-[0.15em] text-regulus-copper-trace">
                  Thrust-Aware EDA
                </div>
                <p className="text-sm leading-relaxed text-regulus-text-dim">
                  100,000+ lines of physics-first electronic design automation. Reads raw GDSII layout files 
                  and computes Casimir force, Q-factor, SPICE netlists, thermal profiles, and mission trajectories. 
                  39 modules, 272 tests, zero mock data. Every number traces to geometry.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {["39 Modules", "272 Tests", "9 Generators"].map((t) => (
                    <span key={t} className="border border-regulus-via/20 bg-regulus-via/5 px-2 py-0.5 text-[0.6rem] tracking-wider text-regulus-via/80">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ */}
      <section className="relative z-10 px-5 py-12 md:py-20">
        <div className="mx-auto max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="mb-8 text-center font-orbitron text-xl tracking-[0.12em] text-regulus-gold md:text-2xl">
              FREQUENTLY ASKED
            </h2>
            <FAQSection />
          </motion.div>
        </div>
      </section>

      {/* Waitlist */}
      <section className="relative z-10 px-5 py-12 md:py-20">
        <div className="mx-auto max-w-lg text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="mb-3 font-orbitron text-xl tracking-[0.12em] text-regulus-gold md:text-2xl">
              STAY IN THE LOOP
            </h2>
            <span className="mx-auto block h-0.5 w-10 bg-regulus-copper" />
            <p className="mx-auto mt-4 mb-8 max-w-md text-sm text-regulus-text-dim">
              Get notified when we reach foundry tape-out, publish new simulation results,
              or open early access.
            </p>

            <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row sm:gap-0">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Name (optional)"
                className="border border-regulus-copper/30 bg-[rgba(0,0,0,0.6)] px-4 py-3 font-share-tech text-sm text-regulus-gold placeholder:text-regulus-text-dim/40 focus:border-regulus-gold focus:outline-none sm:border-r-0 sm:w-36"
              />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="engineer@spacecraft.dev"
                required
                className="flex-1 border border-regulus-copper/30 bg-[rgba(0,0,0,0.6)] px-4 py-3 font-share-tech text-sm text-regulus-gold placeholder:text-regulus-text-dim/40 focus:border-regulus-gold focus:outline-none sm:border-r-0"
              />
              <button
                type="submit"
                disabled={loading}
                className="flex items-center justify-center gap-2 border border-regulus-gold-dim bg-regulus-gold/[0.08] px-6 py-3 font-orbitron text-xs font-bold tracking-[0.1em] text-regulus-gold transition-all duration-300 hover:bg-regulus-gold hover:text-regulus-surface disabled:opacity-50"
              >
                {loading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Send className="h-3.5 w-3.5" />}
                NOTIFY
              </button>
            </form>

            <p className="mt-4 text-[0.6rem] tracking-wider text-regulus-text-dim/30">
              NO SPAM · UNSUBSCRIBE ANYTIME
            </p>
          </motion.div>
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
            <h2 className="mb-4 font-orbitron text-xl tracking-[0.12em] text-regulus-gold md:text-2xl">
              GET IN TOUCH
            </h2>
            <p className="mb-4 max-w-md text-sm text-regulus-text-dim">
              Investor, collaborator, or skeptic. The GDS files are real, the SPICE runs are real, and the physics is peer-reviewable.
            </p>

            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
              <a
                href="mailto:alvinomeda97@gmail.com"
                className="group flex items-center gap-2 border border-regulus-copper/30 px-7 py-3.5 font-share-tech text-sm tracking-[0.08em] text-regulus-text transition-all duration-300 hover:-translate-y-0.5 hover:border-regulus-gold hover:text-regulus-gold hover:shadow-[0_8px_20px_rgba(255,215,0,0.1)]"
              >
                <Mail className="h-4 w-4" />
                EMAIL
              </a>
              <a
                href="https://x.com/Alvinochi97"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 border border-regulus-copper/30 px-7 py-3.5 font-share-tech text-sm tracking-[0.08em] text-regulus-text-dim transition-all duration-300 hover:-translate-y-0.5 hover:border-regulus-gold hover:text-regulus-gold"
              >
                <ExternalLink className="h-3 w-3" />
                @Alvinochi97
              </a>
              <a
                href="https://linkedin.com/in/alvinochieng97"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 border border-regulus-copper/30 px-7 py-3.5 font-share-tech text-sm tracking-[0.08em] text-regulus-text-dim transition-all duration-300 hover:-translate-y-0.5 hover:border-regulus-gold hover:text-regulus-gold"
              >
                <ExternalLink className="h-3 w-3" />
                LinkedIn
              </a>
            </div>

            {/* Founder credit */}
            <p className="mt-8 text-[0.55rem] tracking-[0.12em] text-regulus-text-dim/30">
              ALVIN OCHIENG · ELDORET, KENYA
            </p>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-regulus-silver-dim/10 px-5 py-10">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-4 font-orbitron text-lg tracking-[0.15em] text-regulus-gold">
            KUNSTRIKE VOID
          </div>
          <div className="mx-auto max-w-[700px] font-share-tech text-xs leading-relaxed text-regulus-text-dim/60">
            Proprietary architecture. "Regulus," "Void Tile," and "Fractal Vacuum Drive" are trademarks of Kunstrike Void.
            Specifications subject to vacuum chamber validation. Export restrictions apply to Regulus II and III classes.
            Technology transfer governed by ITAR and equivalent international regulations.
            <br />© 2026 Kunstrike Holdings. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default About;
