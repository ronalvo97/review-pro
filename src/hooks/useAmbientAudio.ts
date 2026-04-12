import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Generates a subtle reactor hum using Web Audio API oscillators.
 * No external audio file needed. Off by default, persists choice in localStorage.
 */
export function useAmbientAudio() {
  const [enabled, setEnabled] = useState(() => {
    try { return localStorage.getItem("kv-audio") === "1"; } catch { return false; }
  });
  const ctxRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);
  const activeRef = useRef(false);

  const start = useCallback(() => {
    if (activeRef.current) return;
    const ctx = new AudioContext();
    const gain = ctx.createGain();
    gain.gain.value = 0;
    gain.connect(ctx.destination);

    // Base hum: 55 Hz
    const o1 = ctx.createOscillator();
    o1.type = "sine";
    o1.frequency.value = 55;
    o1.connect(gain);
    o1.start();

    // Harmonic: 110 Hz, quieter
    const g2 = ctx.createGain();
    g2.gain.value = 0.3;
    g2.connect(gain);
    const o2 = ctx.createOscillator();
    o2.type = "sine";
    o2.frequency.value = 110;
    o2.connect(g2);
    o2.start();

    // Sub-bass pulse: 27.5 Hz
    const g3 = ctx.createGain();
    g3.gain.value = 0.15;
    g3.connect(gain);
    const o3 = ctx.createOscillator();
    o3.type = "sine";
    o3.frequency.value = 27.5;
    o3.connect(g3);
    o3.start();

    // Fade in
    gain.gain.linearRampToValueAtTime(0.06, ctx.currentTime + 1.5);

    ctxRef.current = ctx;
    gainRef.current = gain;
    activeRef.current = true;
  }, []);

  const stop = useCallback(() => {
    if (!ctxRef.current || !gainRef.current) return;
    const ctx = ctxRef.current;
    const gain = gainRef.current;
    gain.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.5);
    setTimeout(() => {
      ctx.close();
      ctxRef.current = null;
      gainRef.current = null;
      activeRef.current = false;
    }, 600);
  }, []);

  const toggle = useCallback(() => {
    setEnabled((prev) => {
      const next = !prev;
      try { localStorage.setItem("kv-audio", next ? "1" : "0"); } catch {}
      return next;
    });
  }, []);

  useEffect(() => {
    if (enabled) start();
    else stop();
    return () => { stop(); };
  }, [enabled, start, stop]);

  return { enabled, toggle };
}
