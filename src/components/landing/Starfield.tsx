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

    // --- Space bodies: meteors & comets ---
    interface SpaceBody {
      x: number; y: number;
      vx: number; vy: number;
      size: number;
      tailLength: number;
      life: number;
      maxLife: number;
      type: "meteor" | "comet";
      color: { r: number; g: number; b: number };
      rotation: number;
      tumble: number;
      fragments: { ox: number; oy: number; size: number; delay: number }[];
    }
    let bodies: SpaceBody[] = [];
    let bodyTimer = 0;
    const BODY_INTERVAL_MIN = 200; // frames between spawns
    const BODY_INTERVAL_MAX = 500;
    let nextBodyAt = BODY_INTERVAL_MIN + Math.random() * (BODY_INTERVAL_MAX - BODY_INTERVAL_MIN);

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

    const makeBody = (): SpaceBody => {
      const isComet = Math.random() > 0.6;
      const side = Math.floor(Math.random() * 4);
      let x: number, y: number, vx: number, vy: number;
      const spd = 1.5 + Math.random() * 3;

      // Spawn from edges with angled trajectories
      switch (side) {
        case 0: // top
          x = Math.random() * canvas.width;
          y = -30;
          vx = (Math.random() - 0.5) * spd * 2;
          vy = spd;
          break;
        case 1: // right
          x = canvas.width + 30;
          y = Math.random() * canvas.height;
          vx = -spd;
          vy = (Math.random() - 0.5) * spd * 2;
          break;
        case 2: // bottom
          x = Math.random() * canvas.width;
          y = canvas.height + 30;
          vx = (Math.random() - 0.5) * spd * 2;
          vy = -spd;
          break;
        default: // left
          x = -30;
          y = Math.random() * canvas.height;
          vx = spd;
          vy = (Math.random() - 0.5) * spd * 2;
          break;
      }

      const maxLife = 180 + Math.random() * 200;
      const size = isComet ? 3 + Math.random() * 5 : 2 + Math.random() * 3;

      // Rocky fragments for meteors
      const fragments = isComet ? [] : Array.from({ length: 3 + Math.floor(Math.random() * 4) }, () => ({
        ox: (Math.random() - 0.5) * size * 2,
        oy: (Math.random() - 0.5) * size * 2,
        size: 0.5 + Math.random() * 1.5,
        delay: Math.random() * 0.3,
      }));

      return {
        x, y, vx, vy, size,
        tailLength: isComet ? 60 + Math.random() * 80 : 20 + Math.random() * 30,
        life: 0, maxLife,
        type: isComet ? "comet" : "meteor",
        color: isComet
          ? { r: 100 + Math.random() * 80, g: 180 + Math.random() * 50, b: 220 + Math.random() * 35 }
          : { r: 200 + Math.random() * 55, g: 120 + Math.random() * 80, b: 40 + Math.random() * 40 },
        rotation: Math.random() * Math.PI * 2,
        tumble: (Math.random() - 0.5) * 0.08,
        fragments,
      };
    };

    const drawBody = (b: SpaceBody) => {
      const progress = b.life / b.maxLife;
      // Fade in first 15%, fade out last 20%
      const fade = progress < 0.15 ? progress / 0.15 : progress > 0.8 ? (1 - progress) / 0.2 : 1;
      const alpha = Math.max(0, Math.min(1, fade));

      if (alpha <= 0) return;

      const { r, g, b: bl } = b.color;

      // Draw tail
      const tailSteps = 20;
      for (let i = 0; i < tailSteps; i++) {
        const t = i / tailSteps;
        const tx = b.x - b.vx * t * b.tailLength;
        const ty = b.y - b.vy * t * b.tailLength;
        const ta = alpha * (1 - t) * 0.5;
        const ts = b.size * (1 - t * 0.7);

        ctx.beginPath();
        ctx.fillStyle = `rgba(${r}, ${g}, ${bl}, ${ta})`;
        ctx.arc(tx, ty, ts, 0, Math.PI * 2);
        ctx.fill();
      }

      if (b.type === "comet") {
        // Glowing coma
        const glow = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.size * 4);
        glow.addColorStop(0, `rgba(${r + 60}, ${g + 40}, ${bl}, ${alpha * 0.4})`);
        glow.addColorStop(0.5, `rgba(${r}, ${g}, ${bl}, ${alpha * 0.1})`);
        glow.addColorStop(1, "transparent");
        ctx.fillStyle = glow;
        ctx.fillRect(b.x - b.size * 4, b.y - b.size * 4, b.size * 8, b.size * 8);

        // Bright nucleus
        ctx.beginPath();
        ctx.fillStyle = `rgba(255, 255, 240, ${alpha * 0.9})`;
        ctx.arc(b.x, b.y, b.size * 0.6, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Meteor: irregular rocky body
        ctx.save();
        ctx.translate(b.x, b.y);
        ctx.rotate(b.rotation);

        // Main rock
        ctx.beginPath();
        ctx.fillStyle = `rgba(${r}, ${g}, ${bl}, ${alpha * 0.9})`;
        ctx.ellipse(0, 0, b.size, b.size * 0.6, 0, 0, Math.PI * 2);
        ctx.fill();

        // Hot glow edge
        ctx.beginPath();
        ctx.fillStyle = `rgba(255, 200, 80, ${alpha * 0.5})`;
        ctx.ellipse(b.size * 0.3, 0, b.size * 0.5, b.size * 0.3, 0, 0, Math.PI * 2);
        ctx.fill();

        // Flying fragments with delay
        for (const frag of b.fragments) {
          const fragProgress = Math.max(0, progress - frag.delay);
          if (fragProgress <= 0) continue;
          const fragAlpha = alpha * Math.min(fragProgress * 5, 1) * 0.7;
          const spread = fragProgress * 15;
          ctx.beginPath();
          ctx.fillStyle = `rgba(${r}, ${g + 30}, ${bl + 20}, ${fragAlpha})`;
          ctx.arc(frag.ox + frag.ox * spread, frag.oy + frag.oy * spread, frag.size, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      }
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
      const blurAlpha = speed > 6 ? 0.08 : 0.15;
      ctx.fillStyle = `rgba(0,0,0,${blurAlpha})`;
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

      // Draw stars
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

        const streakFactor = Math.min(speed / BASE_SPEED, 6);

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

        ctx.beginPath();
        ctx.fillStyle = `rgba(255, 245, 220, ${a})`;
        ctx.arc(sx, sy, size * 0.4, 0, Math.PI * 2);
        ctx.fill();
      }

      // Spawn space bodies with staggered timing
      bodyTimer += 1;
      if (bodyTimer >= nextBodyAt) {
        bodies.push(makeBody());
        bodyTimer = 0;
        nextBodyAt = BODY_INTERVAL_MIN + Math.random() * (BODY_INTERVAL_MAX - BODY_INTERVAL_MIN);
      }

      // Update and draw space bodies
      for (let i = bodies.length - 1; i >= 0; i--) {
        const b = bodies[i];
        b.life += 1;
        b.x += b.vx;
        b.y += b.vy;
        b.rotation += b.tumble;

        // Remove expired or off-screen
        if (b.life > b.maxLife ||
            b.x < -100 || b.x > canvas.width + 100 ||
            b.y < -100 || b.y > canvas.height + 100) {
          bodies.splice(i, 1);
          continue;
        }

        drawBody(b);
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
