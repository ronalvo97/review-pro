import { useEffect, useRef } from "react";

const Starfield = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    const STAR_COUNT = 600;
    const BASE_SPEED = 2.5;
    const MAX_SPEED = 18;
    let speed = BASE_SPEED;
    let targetSpeed = BASE_SPEED;
    let burstTimer = 0;

    interface Star {
      x: number; y: number; z: number; pz: number;
      trail: number; brightness: number;
    }
    let stars: Star[] = [];

    const resize = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight * window.devicePixelRatio;
    };

    const makeStar = (z?: number): Star => {
      const zVal = z ?? Math.random() * canvas.width;
      return {
        x: Math.random() * canvas.width - canvas.width / 2,
        y: Math.random() * canvas.height - canvas.height / 2,
        z: zVal, pz: zVal,
        trail: 0.5 + Math.random() * 1.5,
        brightness: 0.4 + Math.random() * 0.6,
      };
    };

    const init = () => {
      resize();
      stars = Array.from({ length: STAR_COUNT }, () => makeStar());
    };

    const draw = () => {
      // Periodic thrust bursts
      burstTimer += 1;
      if (burstTimer > 180 + Math.random() * 120) {
        targetSpeed = MAX_SPEED;
        burstTimer = 0;
        setTimeout(() => { targetSpeed = BASE_SPEED; }, 800 + Math.random() * 600);
      }
      speed += (targetSpeed - speed) * 0.04;

      // Motion blur trail
      const alpha = speed > 6 ? 0.08 : 0.15;
      ctx.fillStyle = `rgba(0,0,0,${alpha})`;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const cx = canvas.width / 2;
      const cy = canvas.height / 2;

      // Warp ring glow during burst
      if (speed > 6) {
        const intensity = Math.min((speed - 6) / 12, 1);
        const gradient = ctx.createRadialGradient(cx, cy, 0, cx, cy, cx * 0.6);
        gradient.addColorStop(0, `rgba(255, 215, 0, ${intensity * 0.03})`);
        gradient.addColorStop(0.5, `rgba(255, 180, 50, ${intensity * 0.015})`);
        gradient.addColorStop(1, "transparent");
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }

      for (const star of stars) {
        star.pz = star.z;
        star.z -= speed * star.trail;

        if (star.z <= 0) {
          Object.assign(star, makeStar(canvas.width));
        }

        const sx = (star.x / star.z) * cx + cx;
        const sy = (star.y / star.z) * cy + cy;
        const px = (star.x / star.pz) * cx + cx;
        const py = (star.y / star.pz) * cy + cy;

        const life = 1 - star.z / canvas.width;
        const size = Math.max(0, life * 3);
        const a = life * star.brightness;

        // Streak length grows with speed
        const streakFactor = Math.min(speed / BASE_SPEED, 6);

        // Gold-white color shift at high speed
        const r = 255;
        const g = speed > 6 ? 225 + Math.round(life * 30) : 200 + Math.round(life * 55);
        const b = speed > 6 ? 180 + Math.round(life * 75) : 50 + Math.round(life * 100);

        ctx.beginPath();
        ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${a * 0.7})`;
        ctx.lineWidth = size * 0.8;
        ctx.moveTo(px, py);
        ctx.lineTo(
          sx + (sx - px) * streakFactor * 0.3,
          sy + (sy - py) * streakFactor * 0.3
        );
        ctx.stroke();

        // Bright head
        ctx.beginPath();
        ctx.fillStyle = `rgba(255, 245, 220, ${a})`;
        ctx.arc(sx, sy, size * 0.4, 0, Math.PI * 2);
        ctx.fill();
      }

      animId = requestAnimationFrame(draw);
    };

    init();
    draw();
    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 h-full w-full"
      style={{ opacity: 0.5 }}
    />
  );
};

export default Starfield;
