import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import asteroid1 from "@/assets/asteroid-1.jpg";
import asteroid2 from "@/assets/asteroid-2.jpg";
import asteroid3 from "@/assets/asteroid-3.jpg";

const asteroidImages = [asteroid1, asteroid2, asteroid3];

interface FlyingRock {
  id: number;
  img: string;
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  duration: number;
  delay: number;
  rotation: number;
  size: number;
}

let rockIdCounter = 0;

const Starfield = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [rocks, setRocks] = useState<FlyingRock[]>([]);
  const [shake, setShake] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Spawn flying asteroid images periodically
  useEffect(() => {
    const spawnRock = () => {
      const img = asteroidImages[Math.floor(Math.random() * asteroidImages.length)];
      const side = Math.random();
      let startX: number, startY: number;

      // Start from edges / far away (small)
      if (side < 0.3) {
        startX = 10 + Math.random() * 80;
        startY = -10;
      } else if (side < 0.6) {
        startX = 105;
        startY = Math.random() * 80;
      } else {
        startX = -5;
        startY = Math.random() * 80;
      }

      // Fly toward center/viewer
      const endX = 30 + Math.random() * 40;
      const endY = 30 + Math.random() * 40;

      const rock: FlyingRock = {
        id: rockIdCounter++,
        img,
        startX,
        startY,
        endX,
        endY,
        duration: 3 + Math.random() * 4,
        delay: 0,
        rotation: Math.random() * 720 - 360,
        size: 40 + Math.random() * 100,
      };

      setRocks((prev) => [...prev.slice(-4), rock]);

      // Screen shake when rock gets close
      setTimeout(() => {
        setShake(true);
        setTimeout(() => setShake(false), 300);
      }, (rock.duration * 0.7) * 1000);
    };

    // Initial delay then periodic
    const firstTimeout = setTimeout(spawnRock, 2000);
    const interval = setInterval(spawnRock, 4000 + Math.random() * 3000);

    return () => {
      clearTimeout(firstTimeout);
      clearInterval(interval);
    };
  }, []);

  // Canvas starfield + golden fire particles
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

    // Fire/ember particles
    interface Ember {
      x: number; y: number;
      vx: number; vy: number;
      life: number; maxLife: number;
      size: number;
      r: number; g: number; b: number;
    }
    let embers: Ember[] = [];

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

    // Spawn golden fire embers continuously
    const spawnEmbers = (cx: number, cy: number) => {
      for (let i = 0; i < 3; i++) {
        embers.push({
          x: cx * (0.4 + Math.random() * 0.2),
          y: cy * (0.4 + Math.random() * 0.2),
          vx: (Math.random() - 0.5) * 4,
          vy: (Math.random() - 0.5) * 4 - 1,
          life: 0,
          maxLife: 30 + Math.random() * 40,
          size: 1 + Math.random() * 3,
          r: 255,
          g: 150 + Math.random() * 80,
          b: Math.random() * 50,
        });
      }
    };

    const init = () => {
      resize();
      stars = Array.from({ length: STAR_COUNT }, () => makeStar());
    };

    const draw = () => {
      burstTimer += 1;
      if (burstTimer > 180 + Math.random() * 120) {
        targetSpeed = MAX_SPEED;
        burstTimer = 0;
        setTimeout(() => { targetSpeed = BASE_SPEED; }, 800 + Math.random() * 600);
      }
      speed += (targetSpeed - speed) * 0.04;

      const blurAlpha = speed > 6 ? 0.08 : 0.15;
      ctx.fillStyle = `rgba(0,0,0,${blurAlpha})`;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const cx = canvas.width / 2;
      const cy = canvas.height / 2;

      // Subtle Earth glow in deep background
      const earthGlow = ctx.createRadialGradient(
        cx * 1.3, cy * 1.4, 0,
        cx * 1.3, cy * 1.4, cx * 0.5
      );
      earthGlow.addColorStop(0, "rgba(40, 80, 160, 0.015)");
      earthGlow.addColorStop(0.4, "rgba(30, 100, 140, 0.008)");
      earthGlow.addColorStop(1, "transparent");
      ctx.fillStyle = earthGlow;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Warp ring glow during burst
      if (speed > 6) {
        const intensity = Math.min((speed - 6) / 12, 1);
        const gradient = ctx.createRadialGradient(cx, cy, 0, cx, cy, cx * 0.6);
        gradient.addColorStop(0, `rgba(255, 215, 0, ${intensity * 0.04})`);
        gradient.addColorStop(0.3, `rgba(255, 160, 20, ${intensity * 0.02})`);
        gradient.addColorStop(1, "transparent");
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }

      // Stars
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

      // Spawn golden fire embers near center
      if (Math.random() > 0.6) {
        spawnEmbers(canvas.width, canvas.height);
      }

      // Update & draw embers (golden fire particles)
      for (let i = embers.length - 1; i >= 0; i--) {
        const e = embers[i];
        e.life += 1;
        e.x += e.vx;
        e.y += e.vy;
        e.vy -= 0.03; // slight upward drift

        if (e.life > e.maxLife) {
          embers.splice(i, 1);
          continue;
        }

        const prog = e.life / e.maxLife;
        const alpha = (1 - prog) * 0.6;
        const s = e.size * (1 - prog * 0.5);

        // Fire glow
        const glow = ctx.createRadialGradient(e.x, e.y, 0, e.x, e.y, s * 3);
        glow.addColorStop(0, `rgba(${e.r}, ${e.g}, ${e.b}, ${alpha * 0.3})`);
        glow.addColorStop(1, "transparent");
        ctx.fillStyle = glow;
        ctx.fillRect(e.x - s * 3, e.y - s * 3, s * 6, s * 6);

        ctx.beginPath();
        ctx.fillStyle = `rgba(${e.r}, ${e.g}, ${e.b}, ${alpha})`;
        ctx.arc(e.x, e.y, s, 0, Math.PI * 2);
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
    <div
      ref={containerRef}
      className="absolute inset-0 h-full w-full overflow-hidden"
      style={{
        transform: shake ? `translate(${Math.random() * 6 - 3}px, ${Math.random() * 6 - 3}px)` : "none",
        transition: shake ? "none" : "transform 0.2s ease-out",
      }}
    >
      {/* Starfield canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 h-full w-full"
        style={{ opacity: 0.55 }}
      />

      {/* Flying asteroid images */}
      <AnimatePresence>
        {rocks.map((rock) => (
          <motion.div
            key={rock.id}
            className="pointer-events-none absolute"
            initial={{
              left: `${rock.startX}%`,
              top: `${rock.startY}%`,
              scale: 0.1,
              opacity: 0,
              rotate: 0,
            }}
            animate={{
              left: `${rock.endX}%`,
              top: `${rock.endY}%`,
              scale: [0.1, 0.4, 1.2, 2.5],
              opacity: [0, 0.7, 0.9, 0],
              rotate: rock.rotation,
            }}
            exit={{ opacity: 0 }}
            transition={{
              duration: rock.duration,
              ease: "easeIn",
            }}
            style={{
              width: rock.size,
              height: rock.size,
            }}
          >
            {/* Golden fire glow behind asteroid */}
            <div
              className="absolute inset-0 rounded-full"
              style={{
                background: "radial-gradient(circle, rgba(255,180,30,0.5) 0%, rgba(255,100,0,0.3) 40%, transparent 70%)",
                transform: "scale(2.5)",
                filter: "blur(8px)",
              }}
            />
            {/* Hot rim glow */}
            <div
              className="absolute inset-0 rounded-full"
              style={{
                background: "radial-gradient(circle, rgba(255,220,100,0.4) 0%, rgba(255,160,0,0.2) 50%, transparent 70%)",
                transform: "scale(1.8)",
                filter: "blur(4px)",
              }}
            />
            {/* Asteroid image */}
            <img
              src={rock.img}
              alt=""
              className="h-full w-full rounded-full object-cover"
              style={{
                filter: "brightness(1.2) contrast(1.3)",
                boxShadow: "0 0 30px 10px rgba(255,150,0,0.4), 0 0 60px 20px rgba(255,100,0,0.2), inset 0 0 20px rgba(255,200,50,0.3)",
              }}
            />
            {/* Front heat shield glow */}
            <div
              className="absolute inset-0 rounded-full"
              style={{
                background: "linear-gradient(135deg, rgba(255,200,50,0.3) 0%, transparent 50%)",
              }}
            />
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Impact flash overlay */}
      {shake && (
        <div
          className="absolute inset-0 z-20"
          style={{
            background: "radial-gradient(circle at center, rgba(255,200,50,0.15) 0%, transparent 60%)",
            animation: "pulse 0.3s ease-out",
          }}
        />
      )}
    </div>
  );
};

export default Starfield;
