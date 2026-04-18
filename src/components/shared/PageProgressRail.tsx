import { useEffect, useState } from "react";

/**
 * Right-edge vertical scroll progress rail.
 * - Thin chip-trace style silver track with a glowing gold filament
 * - Hidden when page is too short to scroll
 * - Hidden on small viewports
 */
const PageProgressRail = () => {
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max < 200) {
        setActive(false);
        return;
      }
      setActive(true);
      const p = Math.min(1, Math.max(0, window.scrollY / max));
      setProgress(p);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  if (!active) return null;

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed right-3 top-1/2 z-[90] hidden h-[40vh] w-[2px] -translate-y-1/2 md:block"
    >
      {/* track */}
      <div className="absolute inset-0 bg-regulus-silver-dim/15" />
      {/* fill */}
      <div
        className="absolute left-0 right-0 top-0 origin-top bg-gradient-to-b from-regulus-gold via-regulus-gold to-regulus-copper"
        style={{
          height: `${progress * 100}%`,
          boxShadow: "0 0 10px hsl(var(--regulus-gold) / 0.6)",
          transition: "height 120ms linear",
        }}
      />
      {/* head node */}
      <div
        className="absolute left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-regulus-gold"
        style={{
          top: `calc(${progress * 100}% - 4px)`,
          boxShadow: "0 0 12px hsl(var(--regulus-gold) / 0.9)",
          transition: "top 120ms linear",
        }}
      />
    </div>
  );
};

export default PageProgressRail;
