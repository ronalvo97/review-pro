import { useState, useEffect } from "react";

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

    return () => observer.disconnect();
  }, []);

  return (
    <nav className="fixed left-0 right-0 top-12 z-50 border-b border-border bg-background/90 backdrop-blur-lg">
      <div className="mx-auto flex max-w-5xl gap-1 overflow-x-auto px-5 py-3">
        {sections.map(({ id, label }) => (
          <a
            key={id}
            href={`#${id}`}
            className={`whitespace-nowrap rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
              active === id
                ? "bg-accent text-accent-foreground"
                : "text-muted-foreground hover:bg-muted hover:text-foreground"
            }`}
          >
            {label}
          </a>
        ))}
      </div>
    </nav>
  );
};

export default StickyNav;
