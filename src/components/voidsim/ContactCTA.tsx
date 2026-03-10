import { motion } from "framer-motion";
import { Mail, ArrowUpRight } from "lucide-react";

const ContactCTA = () => {
  return (
    <section className="relative overflow-hidden border-t border-accent/20 bg-gradient-to-b from-transparent via-card/50 to-card">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,hsl(var(--accent)/0.06),transparent_70%)]" />

      <div className="relative mx-auto max-w-3xl px-5 py-24 text-center md:py-32">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
        >
          {/* Big statement */}
          <h2 className="mb-4 font-orbitron text-3xl font-bold leading-tight tracking-[0.06em] text-foreground md:text-5xl">
            LET'S <span className="text-accent">TALK.</span>
          </h2>
          <p className="mx-auto mb-10 max-w-xl text-sm leading-relaxed text-muted-foreground md:text-base">
            Investor, collaborator, or skeptic — the GDS files are real, the
            SPICE runs are real, and the physics is peer-reviewable. Reach out.
          </p>

          {/* Contact buttons */}
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="mailto:alvinomeda97@gmail.com"
              className="group flex items-center gap-3 border-2 border-accent bg-accent/5 px-8 py-4 font-orbitron text-sm font-bold tracking-[0.12em] text-accent transition-all duration-500 hover:bg-accent hover:text-background hover:shadow-[0_0_40px_hsl(var(--accent)/0.3)]"
            >
              <Mail className="h-4 w-4" />
              <span>EMAIL</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-all duration-300 group-hover:opacity-100" />
            </a>
            <a
              href="https://x.com/Alvinochi97"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 border border-foreground/20 px-8 py-4 font-orbitron text-sm font-bold tracking-[0.12em] text-foreground/80 transition-all duration-300 hover:border-foreground/50 hover:text-foreground"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
              <span>@ALVINOCHI97</span>
            </a>
          </div>

          <p className="mt-8 text-[0.6rem] uppercase tracking-[0.2em] text-muted-foreground/40">
            Eldoret, Kenya · Response within 24h
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactCTA;
