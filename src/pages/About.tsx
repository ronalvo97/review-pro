import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Mail, ExternalLink, Send, Loader2 } from "lucide-react";
import { toast } from "sonner";
import PageSEO from "@/components/shared/PageSEO";
import { submitWaitlist } from "@/lib/waitlist";

const expertise = [
  "Semiconductor Design",
  "Quantum Vacuum Physics",
  "MEMS Engineering",
  "EDA Development",
  "SPICE Simulation",
  "RTL-to-GDSII",
];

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
            <div
              className="pointer-events-none absolute left-[-100%] top-0 h-full w-1/2"
              style={{
                background: "linear-gradient(90deg, transparent, hsl(220 12% 65% / 0.08), transparent)",
                animation: "scanHero 5s linear infinite",
              }}
            />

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
