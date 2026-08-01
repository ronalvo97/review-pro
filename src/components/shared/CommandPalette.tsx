import { useEffect, useState, useMemo, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Home, Cpu, Atom, User, ArrowRight, Command as CmdIcon } from "lucide-react";

type Cmd = {
  id: string;
  label: string;
  hint: string;
  to: string;
  icon: typeof Home;
  keys: string[];
};

const COMMANDS: Cmd[] = [
  { id: "home", label: "Home", hint: "Propulsion Through Geometry", to: "/", icon: Home, keys: ["h", "home", "landing"] },
  { id: "voidsim", label: "Simulation", hint: "VoidSim EDA, inside Regulus", to: "/regulus#voidsim", icon: Cpu, keys: ["v", "voidsim", "eda", "sim", "simulation"] },
  { id: "regulus", label: "Regulus", hint: "Reactor Architecture", to: "/regulus", icon: Atom, keys: ["r", "regulus", "reactor", "chip"] },
  { id: "about", label: "About", hint: "Founders, FAQ, Waitlist", to: "/about", icon: User, keys: ["a", "about", "faq", "waitlist", "contact"] },
];

const CommandPalette = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  // Hotkey: K, /, or ⌘K
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      const typing = tag === "INPUT" || tag === "TEXTAREA" || (e.target as HTMLElement)?.isContentEditable;

      if ((e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((o) => !o);
        return;
      }
      if (!typing && (e.key === "k" || e.key === "K" || e.key === "/")) {
        e.preventDefault();
        setOpen(true);
        return;
      }
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (open) {
      setQuery("");
      setActive(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [open]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return COMMANDS;
    return COMMANDS.filter(
      (c) =>
        c.label.toLowerCase().includes(q) ||
        c.hint.toLowerCase().includes(q) ||
        c.keys.some((k) => k.includes(q))
    );
  }, [query]);

  useEffect(() => {
    setActive(0);
  }, [query]);

  const onListKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      const cmd = filtered[active];
      if (cmd) {
        navigate(cmd.to);
        setOpen(false);
      }
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          className="fixed inset-0 z-[200] flex items-start justify-center bg-black/70 px-4 pt-[18vh] backdrop-blur-md"
          onClick={() => setOpen(false)}
        >
          <motion.div
            initial={{ y: -16, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: -8, opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl overflow-hidden border border-regulus-gold/20 bg-[rgba(8,8,8,0.96)] shadow-[0_0_60px_rgba(255,215,0,0.12)]"
          >
            {/* sweep accent */}
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-regulus-gold/60 to-transparent" />

            <div className="flex items-center gap-3 border-b border-regulus-silver-dim/10 px-4 py-3">
              <CmdIcon className="h-4 w-4 text-regulus-gold" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={onListKey}
                placeholder="Jump to..."
                className="flex-1 bg-transparent font-share-tech text-sm tracking-[0.08em] text-regulus-silver-bright placeholder:text-regulus-text-dim/50 focus:outline-none"
              />
              <kbd className="hidden border border-regulus-silver-dim/20 px-1.5 py-0.5 font-share-tech text-[0.55rem] uppercase tracking-wider text-regulus-text-dim sm:inline-block">
                ESC
              </kbd>
            </div>

            <ul className="max-h-[50vh] overflow-y-auto py-1">
              {filtered.length === 0 && (
                <li className="px-4 py-6 text-center font-share-tech text-xs text-regulus-text-dim">
                  No matches. Try "regulus", "eda", or "faq".
                </li>
              )}
              {filtered.map((cmd, i) => {
                const Icon = cmd.icon;
                const isActive = i === active;
                const current = location.pathname === cmd.to;
                return (
                  <li key={cmd.id}>
                    <button
                      onMouseEnter={() => setActive(i)}
                      onClick={() => {
                        navigate(cmd.to);
                        setOpen(false);
                      }}
                      className={`flex w-full items-center gap-3 px-4 py-3 text-left transition-colors ${
                        isActive
                          ? "bg-regulus-gold/8 text-regulus-gold"
                          : "text-regulus-silver hover:bg-regulus-silver-dim/5"
                      }`}
                    >
                      <Icon className={`h-4 w-4 ${isActive ? "text-regulus-gold" : "text-regulus-silver-dim"}`} />
                      <div className="flex-1">
                        <div className="font-orbitron text-xs font-bold tracking-[0.12em] uppercase">
                          {cmd.label}
                          {current && (
                            <span className="ml-2 font-share-tech text-[0.55rem] tracking-wider text-regulus-copper-trace">
                              ● HERE
                            </span>
                          )}
                        </div>
                        <div className="font-share-tech text-[0.65rem] text-regulus-text-dim">
                          {cmd.hint}
                        </div>
                      </div>
                      <ArrowRight
                        className={`h-3.5 w-3.5 transition-all ${
                          isActive ? "translate-x-0 text-regulus-gold" : "-translate-x-1 text-transparent"
                        }`}
                      />
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="flex items-center justify-between border-t border-regulus-silver-dim/10 bg-[rgba(0,0,0,0.4)] px-4 py-2 font-share-tech text-[0.55rem] uppercase tracking-[0.15em] text-regulus-text-dim">
              <div className="flex items-center gap-3">
                <span><kbd className="text-regulus-silver">↑↓</kbd> navigate</span>
                <span><kbd className="text-regulus-silver">↵</kbd> select</span>
              </div>
              <span className="text-regulus-copper-trace">KUNSTRIKE :: NAV</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CommandPalette;
