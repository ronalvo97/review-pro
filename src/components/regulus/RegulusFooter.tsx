import { Mail } from "lucide-react";

const RegulusFooter = () => {
  return (
    <footer className="relative z-10 px-5 pb-20 pt-10">
      <div className="mx-auto max-w-[1300px]">
        <div className="glass-panel p-12 text-center">
          <div className="mb-4 font-orbitron text-2xl tracking-[0.15em] text-regulus-gold">
            KUNSTRIKE VOID
          </div>
          <div className="mb-2 font-share-tech text-sm text-regulus-text-dim">
            Building propulsion at the intersection of geometry and vacuum physics.
          </div>
          <div className="mb-10 font-share-tech text-sm text-regulus-copper-trace">
            Founded by Alvin Ochieng — Eldoret, Kenya
          </div>

          <div className="mb-10 flex flex-col items-center justify-center gap-4 md:flex-row md:gap-8">
            <a
              href="mailto:alvinomeda97@gmail.com"
              className="flex items-center gap-2 border border-regulus-copper/30 px-7 py-3.5 font-share-tech text-sm tracking-[0.08em] text-regulus-text transition-all duration-300 hover:-translate-y-0.5 hover:border-regulus-gold hover:text-regulus-gold hover:shadow-[0_8px_20px_rgba(255,215,0,0.1)]"
            >
              <Mail className="h-4 w-4" />
              EMAIL
            </a>
            <a
              href="https://x.com/Alvinochi97"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 border border-regulus-copper/30 px-7 py-3.5 font-share-tech text-sm tracking-[0.08em] text-regulus-text transition-all duration-300 hover:-translate-y-0.5 hover:border-regulus-gold hover:text-regulus-gold hover:shadow-[0_8px_20px_rgba(255,215,0,0.1)]"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
              @Alvinochi97
            </a>
            <a
              href="https://www.linkedin.com/in/alvinochieng97"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 border border-regulus-copper/30 px-7 py-3.5 font-share-tech text-sm tracking-[0.08em] text-regulus-text transition-all duration-300 hover:-translate-y-0.5 hover:border-regulus-gold hover:text-regulus-gold hover:shadow-[0_8px_20px_rgba(255,215,0,0.1)]"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
              LINKEDIN
            </a>
          </div>

          <div className="mx-auto max-w-[700px] border-t border-regulus-copper/15 pt-6 font-share-tech text-xs leading-relaxed text-regulus-text-dim/60">
            Proprietary architecture. "Regulus," "Void Tile," and "Fractal Vacuum Drive" are trademarks of Kunstrike Void.
            Specifications subject to vacuum chamber validation. Export restrictions apply to Regulus II and III classes.
            Technology transfer governed by ITAR and equivalent international regulations.
            <br />© 2026 Kunstrike Holdings. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default RegulusFooter;
