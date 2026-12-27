import { useState, useEffect, useRef } from "react";

const sections = [
  { id: "sandbox", label: "Sandbox" },
  { id: "architecture", label: "Architecture" },
  { id: "calculator", label: "Calculator" },
  { id: "modules", label: "Modules" },
  { id: "causality", label: "Causality" },
  { id: "voidsim", label: "VoidSim" },
  { id: "deployment", label: "Deployment" },
];

const RegulusStickyNav = () => {
  const [active, setActive] = useState("");
  const [power, setPower] = useState(0);
  const rafRef = useRef(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((e) => e.isIntersecting);
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-30% 0px -60% 0px" }
    );

    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    const onScroll = () => {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        setPower(docHeight > 0 ? Math.min((scrollTop / docHeight) * 100, 100) : 0);
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const reactorKeV = (power * 2.45).toFixed(1);

  return (
    <nav className="fixed left-0 right-0 top-12 z-50 border-b border-regulus-gold/10 bg-regulus-surface/90 backdrop-blur-lg">
      {/* Reactor core bar */}
      <div className="relative h-[2px] w-full overflow-hidden bg-regulus-gold/5">
        <div
          className="absolute inset-y-0 right-1/2 origin-right transition-transform duration-150 ease-out"
          style={{
            transform: `scaleX(${power / 100})`,
            background: `linear-gradient(270deg, hsl(var(--regulus-gold)) 0%, hsl(var(--regulus-copper)) 60%, transparent 100%)`,
          }}
        />
        <div
          className="absolute inset-y-0 left-1/2 origin-left transition-transform duration-150 ease-out"
          style={{
            transform: `scaleX(${power / 100})`,
            background: `linear-gradient(90deg, hsl(var(--regulus-gold)) 0%, hsl(var(--regulus-copper)) 60%, transparent 100%)`,
          }}
        />
        {power > 1 && (
          <div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-4 w-8 rounded-full blur-sm"
            style={{
              background: `radial-gradient(circle, hsl(var(--regulus-gold-bright)), transparent)`,
              opacity: Math.min(power / 50, 1),
            }}
          />
        )}
      </div>

      <div className="mx-auto flex max-w-5xl items-center gap-1 overflow-x-auto px-3 py-2.5 sm:px-5 sm:py-3">
        {sections.map(({ id, label }) => (
          <a
            key={id}
            href={`#${id}`}
            onClick={(e) => {
              e.preventDefault();
              const el = document.getElementById(id);
              if (el) {
                const navHeight = 96; // top nav + sticky nav
                const top = el.getBoundingClientRect().top + window.scrollY - navHeight;
                window.scrollTo({ top, behavior: "smooth" });
              }
            }}
            className={`whitespace-nowrap rounded-full px-2.5 py-1.5 font-share-tech text-[0.65rem] tracking-[0.08em] transition-colors sm:px-4 sm:text-sm ${
              active === id
                ? "bg-regulus-gold/10 text-regulus-gold"
                : "text-regulus-text-dim hover:bg-regulus-gold/5 hover:text-regulus-text"
            }`}
          >
            {label}
          </a>
        ))}

        <span className="ml-auto hidden whitespace-nowrap font-mono text-[10px] tracking-wider text-regulus-copper-trace/70 sm:inline-block">
          REACTOR {reactorKeV} keV
        </span>
      </div>
    </nav>
  );
};

export default RegulusStickyNav;
