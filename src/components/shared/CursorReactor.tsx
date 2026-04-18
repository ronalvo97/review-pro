import { useEffect, useRef, useState } from "react";

/**
 * Magnetic dual-ring cursor follower.
 * - Outer silver ring lags with spring easing
 * - Inner gold dot tracks 1:1
 * - Expands + glows when hovering interactive elements
 * - Hidden on touch devices and when reduced-motion is requested
 */
const CursorReactor = () => {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [hot, setHot] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isTouch && !reduce) setEnabled(true);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let ox = mx;
    let oy = my;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement | null;
      const interactive = !!target?.closest("a,button,input,textarea,[role=button],[data-cursor=hot]");
      setHot(interactive);
    };

    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    const tick = () => {
      ox += (mx - ox) * 0.18;
      oy += (my - oy) * 0.18;
      if (innerRef.current) {
        innerRef.current.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
      }
      if (outerRef.current) {
        outerRef.current.style.transform = `translate3d(${ox}px, ${oy}px, 0) translate(-50%, -50%)`;
      }
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
      cancelAnimationFrame(raf);
    };
  }, [enabled, visible]);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={outerRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[150] rounded-full border transition-[width,height,border-color,opacity,box-shadow] duration-200 ease-out"
        style={{
          width: hot ? 56 : 32,
          height: hot ? 56 : 32,
          borderColor: hot ? "hsl(var(--regulus-gold) / 0.7)" : "hsl(var(--regulus-silver-dim) / 0.45)",
          boxShadow: hot ? "0 0 24px hsl(var(--regulus-gold) / 0.35)" : "none",
          opacity: visible ? 1 : 0,
          mixBlendMode: "screen",
        }}
      />
      <div
        ref={innerRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[150] h-1.5 w-1.5 rounded-full transition-[opacity,background-color,box-shadow] duration-200"
        style={{
          backgroundColor: hot ? "hsl(var(--regulus-gold))" : "hsl(var(--regulus-silver-bright))",
          boxShadow: hot
            ? "0 0 12px hsl(var(--regulus-gold) / 0.8)"
            : "0 0 6px hsl(var(--regulus-silver) / 0.5)",
          opacity: visible ? 1 : 0,
        }}
      />
    </>
  );
};

export default CursorReactor;
