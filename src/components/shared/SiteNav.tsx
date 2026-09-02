import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import AudioToggle from "@/components/shared/AudioToggle";

const navLinks = [
  { to: "/", label: "HOME" },
  { to: "/regulus", label: "REGULUS" },
  { to: "/about", label: "ABOUT" },
];

const SiteNav = () => {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);

  return (
    <nav className="fixed left-0 right-0 top-0 z-[100] border-b border-regulus-silver-dim/10 bg-[rgba(10,10,10,0.6)] backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <Link
          to="/"
          className="group relative font-orbitron text-base font-bold tracking-[0.12em] transition-all duration-300"
        >
          <span className="gold-gradient-text">KUNSTRIKE VOID</span>
          <span className="absolute inset-0 font-orbitron text-base font-bold tracking-[0.12em] silver-gradient-text opacity-0 transition-opacity duration-500 group-hover:opacity-100">
            KUNSTRIKE VOID
          </span>
        </Link>

        {/* Desktop links */}
        <div className="hidden items-center gap-0.5 md:flex">
          {navLinks.map((link) => {
            const active = location.pathname === link.to;
            const hovered = hoveredLink === link.to;
            return (
              <Link
                key={link.to}
                to={link.to}
                onMouseEnter={() => setHoveredLink(link.to)}
                onMouseLeave={() => setHoveredLink(null)}
                className={`relative px-4 py-2 font-share-tech text-xs tracking-[0.12em] transition-all duration-300 ${
                  active
                    ? "text-regulus-gold"
                    : hovered
                    ? "text-regulus-silver-bright"
                    : "text-regulus-text-dim hover:text-regulus-silver"
                }`}
              >
                {link.label}
                {active && (
                  <motion.div
                    layoutId="nav-indicator"
                    className="absolute bottom-0 left-2 right-2 h-[1px] bg-gradient-to-r from-regulus-gold via-regulus-silver-bright to-regulus-gold"
                    transition={{ duration: 0.3, type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                {hovered && !active && (
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    exit={{ scaleX: 0 }}
                    className="absolute bottom-0 left-3 right-3 h-[1px] bg-regulus-silver-dim/40 origin-center"
                    transition={{ duration: 0.2 }}
                  />
                )}
              </Link>
            );
          })}

          {/* Silver accent dot separator */}
          <div className="ml-3 h-1 w-1 rounded-full bg-regulus-silver-dim/30" />
          <div className="ml-2 flex items-center gap-2">
            <button
              onClick={() => window.dispatchEvent(new KeyboardEvent("keydown", { key: "k" }))}
              title="Open command palette (K)"
              className="hidden items-center gap-1 border border-regulus-silver-dim/20 px-1.5 py-0.5 font-share-tech text-[0.55rem] uppercase tracking-[0.15em] text-regulus-text-dim transition-all hover:border-regulus-gold/40 hover:text-regulus-gold lg:inline-flex"
            >
              <span className="text-regulus-silver">K</span>
              <span>jump</span>
            </button>
            <AudioToggle />
          </div>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          className="text-regulus-silver-edge transition-colors hover:text-regulus-gold md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-regulus-silver-dim/10 bg-[rgba(10,10,10,0.95)] md:hidden"
          >
            {navLinks.map((link, i) => (
              <motion.div
                key={link.to}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <Link
                  to={link.to}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-3 px-5 py-3.5 font-share-tech text-xs tracking-[0.12em] transition-colors ${
                    location.pathname === link.to
                      ? "text-regulus-gold"
                      : "text-regulus-text-dim hover:text-regulus-silver-bright"
                  }`}
                >
                  <span className={`h-1 w-1 rounded-full ${
                    location.pathname === link.to ? "bg-regulus-gold" : "bg-regulus-silver-dim/30"
                  }`} />
                  {link.label}
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default SiteNav;
