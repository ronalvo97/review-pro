import { useRef, useEffect, useState, useCallback } from "react";
import { motion, useInView } from "framer-motion";

/**
 * Vacuum Mode Density Visualizer
 *
 * Shows how boundary conditions exclude electromagnetic modes
 * inside a cavity compared to free space. This is the physical
 * mechanism behind the Casimir effect: fewer modes inside →
 * lower radiation pressure inside → net inward force.
 *
 * Physics: Only modes with λ/2 = d/n (integer n) fit between
 * conducting boundaries separated by distance d.
 * (Casimir, 1948; Milonni, "The Quantum Vacuum", 1994)
 */

const COLORS = {
  gold: "#FFD700",
  goldDim: "rgba(255, 215, 0, 0.3)",
  goldFaint: "rgba(255, 215, 0, 0.08)",
  copper: "#B87333",
  copperDim: "rgba(184, 115, 51, 0.4)",
  surface: "#0a0a0a",
  text: "rgba(255, 255, 255, 0.5)",
  excluded: "rgba(255, 60, 60, 0.25)",
  allowed: "rgba(100, 255, 100, 0.2)",
};

function drawVisualizer(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  gapNm: number,
  time: number
) {
  ctx.clearRect(0, 0, width, height);

  const gap_m = gapNm * 1e-9;
  const midX = width / 2;
  const plateHeight = height * 0.7;
  const plateTop = height * 0.12;
  const plateBottom = plateTop + plateHeight;

  // Scale: map gap to visual width (plates are ~40% of canvas width apart)
  const plateSpacing = width * 0.22;
  const leftPlate = midX - plateSpacing / 2;
  const rightPlate = midX + plateSpacing / 2;

  // === FREE SPACE (outside) - draw standing waves ===
  const maxModes = 12;
  const waveAmplitude = 8;

  // Left side: free space modes (many wavelengths fit)
  const freeRegionLeft = 15;
  const freeRegionRight = leftPlate - 10;
  const freeWidth = freeRegionRight - freeRegionLeft;

  ctx.save();
  ctx.globalAlpha = 0.06;
  ctx.fillStyle = COLORS.allowed;
  ctx.fillRect(freeRegionLeft, plateTop, freeWidth, plateHeight);
  ctx.restore();

  // Draw free-space modes (dense spectrum)
  for (let n = 1; n <= maxModes; n++) {
    const wavelength = freeWidth / n;
    if (wavelength < 4) continue;

    const phase = time * 0.8 * (1 + n * 0.1);
    const alpha = Math.max(0.08, 0.35 - n * 0.025);

    ctx.beginPath();
    ctx.strokeStyle = COLORS.gold;
    ctx.globalAlpha = alpha;
    ctx.lineWidth = 1.2;

    for (let y = plateTop; y <= plateBottom; y += 1) {
      const t = (y - plateTop) / plateHeight;
      const envelope = Math.sin(Math.PI * t);
      const x =
        freeRegionLeft +
        freeWidth / 2 +
        Math.sin((n * Math.PI * t) + phase) * waveAmplitude * envelope;
      if (y === plateTop) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.globalAlpha = 1;
  }

  // Right side: mirror of free space
  const freeRegionRight2Left = rightPlate + 10;
  const freeRegionRight2Right = width - 15;
  const freeWidth2 = freeRegionRight2Right - freeRegionRight2Left;

  ctx.save();
  ctx.globalAlpha = 0.06;
  ctx.fillStyle = COLORS.allowed;
  ctx.fillRect(freeRegionRight2Left, plateTop, freeWidth2, plateHeight);
  ctx.restore();

  for (let n = 1; n <= maxModes; n++) {
    const wavelength = freeWidth2 / n;
    if (wavelength < 4) continue;

    const phase = time * 0.8 * (1 + n * 0.1);
    const alpha = Math.max(0.08, 0.35 - n * 0.025);

    ctx.beginPath();
    ctx.strokeStyle = COLORS.gold;
    ctx.globalAlpha = alpha;
    ctx.lineWidth = 1.2;

    for (let y = plateTop; y <= plateBottom; y += 1) {
      const t = (y - plateTop) / plateHeight;
      const envelope = Math.sin(Math.PI * t);
      const x =
        freeRegionRight2Left +
        freeWidth2 / 2 +
        Math.sin((n * Math.PI * t) + phase) * waveAmplitude * envelope;
      if (y === plateTop) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.globalAlpha = 1;
  }

  // === CAVITY (between plates) — only modes that fit ===
  const cavityWidth = rightPlate - leftPlate;

  // How many modes fit? λ/2 must divide gap evenly
  // For visualization: n modes fit where n ≤ gap proportional scaling
  const maxCavityModes = Math.max(1, Math.floor(gapNm / 30));
  const actualCavityModes = Math.min(maxCavityModes, 6);

  // Dim background for cavity (fewer modes = less energy)
  ctx.save();
  ctx.globalAlpha = 0.04;
  ctx.fillStyle = actualCavityModes < maxModes * 0.5 ? COLORS.excluded : COLORS.allowed;
  ctx.fillRect(leftPlate + 2, plateTop, cavityWidth - 4, plateHeight);
  ctx.restore();

  // Draw allowed cavity modes
  for (let n = 1; n <= actualCavityModes; n++) {
    const phase = time * 0.8 * (1 + n * 0.1);
    const alpha = Math.max(0.15, 0.5 - n * 0.06);

    ctx.beginPath();
    ctx.strokeStyle = COLORS.gold;
    ctx.globalAlpha = alpha;
    ctx.lineWidth = 1.5;

    for (let y = plateTop; y <= plateBottom; y += 1) {
      const t = (y - plateTop) / plateHeight;
      const envelope = Math.sin(Math.PI * t);
      const x =
        leftPlate +
        cavityWidth / 2 +
        Math.sin((n * Math.PI * t) + phase) * waveAmplitude * 0.7 * envelope;
      if (y === plateTop) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.globalAlpha = 1;
  }

  // === Draw conducting plates ===
  const plateWidth = 3;

  // Left plate
  const plateGrad1 = ctx.createLinearGradient(leftPlate - plateWidth, 0, leftPlate + plateWidth, 0);
  plateGrad1.addColorStop(0, "transparent");
  plateGrad1.addColorStop(0.5, COLORS.gold);
  plateGrad1.addColorStop(1, "transparent");
  ctx.fillStyle = plateGrad1;
  ctx.globalAlpha = 0.8;
  ctx.fillRect(leftPlate - plateWidth / 2, plateTop - 5, plateWidth, plateHeight + 10);

  // Right plate
  const plateGrad2 = ctx.createLinearGradient(rightPlate - plateWidth, 0, rightPlate + plateWidth, 0);
  plateGrad2.addColorStop(0, "transparent");
  plateGrad2.addColorStop(0.5, COLORS.gold);
  plateGrad2.addColorStop(1, "transparent");
  ctx.fillStyle = plateGrad2;
  ctx.globalAlpha = 0.8;
  ctx.fillRect(rightPlate - plateWidth / 2, plateTop - 5, plateWidth, plateHeight + 10);
  ctx.globalAlpha = 1;

  // === Pressure arrows ===
  const arrowY = plateTop + plateHeight / 2;

  // Outside pressure (many modes → high pressure → pushes inward)
  drawArrow(ctx, freeRegionRight - 15, arrowY, leftPlate + 8, arrowY, COLORS.gold, 0.6, "P_outside");
  drawArrow(ctx, freeRegionRight2Left + 15, arrowY, rightPlate - 8, arrowY, COLORS.gold, 0.6, "P_outside");

  // Inside pressure (fewer modes → lower pressure)
  if (actualCavityModes > 0) {
    drawArrow(ctx, leftPlate + cavityWidth * 0.35, arrowY - 15, leftPlate + 12, arrowY - 15, COLORS.copperDim, 0.3, "P_inside");
    drawArrow(ctx, rightPlate - cavityWidth * 0.35, arrowY - 15, rightPlate - 12, arrowY - 15, COLORS.copperDim, 0.3, "P_inside");
  }

  // === Labels ===
  ctx.globalAlpha = 1;
  ctx.font = "10px 'Share Tech Mono', monospace";
  ctx.textAlign = "center";

  // Mode counts
  ctx.fillStyle = COLORS.text;
  ctx.fillText(`${maxModes} MODES`, (freeRegionLeft + freeRegionRight) / 2, plateBottom + 20);
  ctx.fillText(`${maxModes} MODES`, (freeRegionRight2Left + freeRegionRight2Right) / 2, plateBottom + 20);

  ctx.fillStyle = actualCavityModes < 3 ? "rgba(255, 100, 100, 0.7)" : COLORS.copper;
  ctx.fillText(
    `${actualCavityModes} MODE${actualCavityModes !== 1 ? "S" : ""}`,
    midX,
    plateBottom + 20
  );

  // "FREE SPACE" / "CAVITY" labels
  ctx.font = "9px 'Share Tech Mono', monospace";
  ctx.fillStyle = "rgba(255, 255, 255, 0.3)";
  ctx.fillText("FREE SPACE", (freeRegionLeft + freeRegionRight) / 2, plateTop - 8);
  ctx.fillText("CAVITY", midX, plateTop - 8);
  ctx.fillText("FREE SPACE", (freeRegionRight2Left + freeRegionRight2Right) / 2, plateTop - 8);

  // Gap dimension label
  ctx.fillStyle = COLORS.gold;
  ctx.font = "11px 'Orbitron', sans-serif";
  ctx.fillText(`d = ${gapNm} nm`, midX, plateBottom + 40);

  // Net force indicator
  ctx.font = "9px 'Share Tech Mono', monospace";
  ctx.fillStyle = "rgba(255, 215, 0, 0.5)";
  ctx.fillText("NET INWARD FORCE", midX, plateBottom + 55);
}

function drawArrow(
  ctx: CanvasRenderingContext2D,
  fromX: number,
  fromY: number,
  toX: number,
  toY: number,
  color: string,
  alpha: number,
  _label: string
) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = 1.5;

  ctx.beginPath();
  ctx.moveTo(fromX, fromY);
  ctx.lineTo(toX, toY);
  ctx.stroke();

  // Arrowhead
  const angle = Math.atan2(toY - fromY, toX - fromX);
  const headLen = 6;
  ctx.beginPath();
  ctx.moveTo(toX, toY);
  ctx.lineTo(toX - headLen * Math.cos(angle - 0.4), toY - headLen * Math.sin(angle - 0.4));
  ctx.lineTo(toX - headLen * Math.cos(angle + 0.4), toY - headLen * Math.sin(angle + 0.4));
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

const VacuumModeVisualizer = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { once: false, margin: "-50px" });
  const [gapNm, setGapNm] = useState(100);

  const animate = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    const time = performance.now() / 1000;
    drawVisualizer(ctx, rect.width, rect.height, gapNm, time);
    animRef.current = requestAnimationFrame(animate);
  }, [gapNm]);

  useEffect(() => {
    if (inView) {
      animRef.current = requestAnimationFrame(animate);
    }
    return () => cancelAnimationFrame(animRef.current);
  }, [inView, animate]);

  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="relative mx-auto max-w-[900px] border border-regulus-copper/25 bg-[rgba(10,10,10,0.65)] p-6 backdrop-blur-[25px] md:p-10"
    >
      <div className="absolute left-5 top-3 font-share-tech text-[0.7em] tracking-[0.1em] text-regulus-text-dim">
        {"// VACUUM MODE DENSITY - BOUNDARY CONDITION VISUALIZER"}
      </div>

      <h3 className="mb-1 mt-4 text-center font-orbitron text-lg text-regulus-gold md:text-xl">
        MODE EXCLUSION
      </h3>
      <p className="mx-auto mb-6 max-w-xl text-center font-share-tech text-[0.8em] leading-relaxed text-regulus-text-dim">
        Conducting boundaries exclude electromagnetic modes that don't fit. Fewer modes inside
        the cavity means lower radiation pressure inside than outside. The difference is the Casimir force.
      </p>

      <canvas
        ref={canvasRef}
        className="mx-auto mb-6 w-full"
        style={{ height: 280, maxWidth: 700 }}
      />

      {/* Gap slider */}
      <div className="mx-auto max-w-md">
        <label className="mb-2 flex items-center justify-between font-share-tech text-xs tracking-[0.08em] text-regulus-copper-trace">
          <span>PLATE SEPARATION</span>
          <span className="font-orbitron text-regulus-gold">{gapNm} nm</span>
        </label>
        <input
          type="range"
          min={20}
          max={500}
          step={10}
          value={gapNm}
          onChange={(e) => setGapNm(parseInt(e.target.value))}
          className="w-full accent-[hsl(51,100%,50%)]"
        />
        <div className="mt-1 flex justify-between font-share-tech text-[0.65em] text-regulus-text-dim">
          <span>20 nm (few modes)</span>
          <span>500 nm (many modes)</span>
        </div>
      </div>

      {/* Physics note */}
      <div className="mt-6 border-t border-regulus-copper/10 pt-4">
        <p className="text-center font-share-tech text-[0.65em] leading-relaxed text-regulus-text-dim">
          As gap decreases, fewer electromagnetic modes fit between the plates.
          The mode density inside drops below the free-space density, creating a net inward radiation pressure.
          This is the Casimir effect - a direct, measurable consequence of quantum vacuum boundary conditions.
        </p>
        <p className="mt-2 text-center font-share-tech text-[0.55em] italic text-regulus-text-dim/60">
          Milonni, P.W. "The Quantum Vacuum" (1994) · Casimir, H.B.G. (1948) Proc. Kon. Ned. Akad. Wet. 51, 793
        </p>
      </div>
    </motion.div>
  );
};

export default VacuumModeVisualizer;
