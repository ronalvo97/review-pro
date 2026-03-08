import { useState, useEffect, useRef } from "react";

const sections = [
  { id: "architecture", label: "Architecture" },
  { id: "interface", label: "Interface" },
  { id: "geometry", label: "Geometry" },
  { id: "validation", label: "Validation" },
  { id: "spice", label: "SPICE" },
  { id: "demo", label: "Demo" },
];

const StickyNav = () => {
  const [active, setActive] = useState("");
  const [thrust, setThrust] = useState(0); // 0-100 scroll %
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
        setThrust(docHeight > 0 ? Math.min((scrollTop / docHeight) * 100, 100) : 0);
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

  // Map thrust % to a micro-Newton readout like VoidSim telemetry
  const thrustMuN = (thrust * 0.799).toFixed(1); // peaks at 79.9 µN

  return (
    <nav className="fixed left-0 right-0 top-12 z-50 border-b border-border bg-background/90 backdrop-blur-lg">
      {/* Thrust bar — the exhaust trail */}
      <div className="relative h-[2px] w-full overflow-hidden bg-muted/30">
        <div
          className="absolute inset-y-0 left-0 transition-[width] duration-150 ease-out"
          style={{
            width: `${thrust}%`,
            background: `linear-gradient(90deg, hsl(var(--regulus-gold) / 0.1) 0%, hsl(var(--regulus-gold) / 0.6) 60%, hsl(var(--regulus-gold)) 100%)`,
          }}
        />
        {/* Leading glow — the nozzle flare */}
        {thrust > 1 && (
          <div
            className="absolute top-1/2 -translate-y-1/2 h-3 w-6 rounded-full blur-sm transition-[left] duration-150 ease-out"
            style={{
              left: `calc(${thrust}% - 12px)`,
              background: `radial-gradient(circle, hsl(var(--regulus-gold)), transparent)`,
            }}
          />
        )}
      </div>

      <div className="mx-auto flex max-w-5xl items-center gap-1 overflow-x-auto px-5 py-3">
        {sections.map(({ id, label }) => (
          <a
            key={id}
            href={`#${id}`}
            onClick={(e) => {
              e.preventDefault();
              document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
            className={`whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-medium transition-colors sm:px-4 sm:text-sm ${
              active === id
                ? "bg-accent text-accent-foreground"
                : "text-muted-foreground hover:bg-muted hover:text-foreground"
            }`}
          >
            {label}
          </a>
        ))}

        {/* Thrust readout */}
        <span className="ml-auto hidden whitespace-nowrap font-mono text-[10px] tracking-wider text-regulus-gold/70 sm:inline-block">
          THRUST {thrustMuN} µN
        </span>
      </div>
    </nav>
  );
};

export default StickyNav;
