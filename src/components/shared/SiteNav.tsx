import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { to: "/", label: "HOME" },
  { to: "/voidsim", label: "VOIDSIM" },
  { to: "/regulus", label: "REGULUS" },
];

const SiteNav = () => {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const isRegulus = location.pathname === "/regulus" || location.pathname === "/";

  return (
    <nav className="fixed left-0 right-0 top-0 z-[100] border-b border-regulus-gold/10 bg-[rgba(10,10,10,0.6)] backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <Link to="/" className="font-orbitron text-sm font-bold tracking-[0.15em] text-regulus-gold transition-opacity hover:opacity-80">
          KUNSTRIKE
        </Link>

        {/* Desktop links */}
        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => {
            const active = location.pathname === link.to;
            return (
              <Link
                key={link.to}
                to={link.to}
                className={`relative px-4 py-2 font-share-tech text-xs tracking-[0.12em] transition-colors ${
                  active ? "text-regulus-gold" : "text-regulus-text-dim hover:text-regulus-text"
                }`}
              >
                {link.label}
                {active && (
                  <motion.div
                    layoutId="nav-indicator"
                    className="absolute bottom-0 left-2 right-2 h-[1px] bg-regulus-gold"
                    transition={{ duration: 0.3 }}
                  />
                )}
              </Link>
            );
          })}
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="text-regulus-text-dim md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="border-t border-regulus-gold/10 bg-[rgba(10,10,10,0.95)] md:hidden"
        >
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setMobileOpen(false)}
              className={`block px-5 py-3 font-share-tech text-xs tracking-[0.12em] ${
                location.pathname === link.to ? "text-regulus-gold" : "text-regulus-text-dim"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </motion.div>
      )}
    </nav>
  );
};

export default SiteNav;
