import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Activity, Layers3, MoveHorizontal, ShieldAlert, Waves } from "lucide-react";
import {
  getGeometrySandboxModel,
  type GeometrySandboxInputs,
  type GeometryCueLevel,
} from "@/lib/geometry-sandbox-model";

type ViewLens = "reference" | "concept";

const INITIAL_INPUTS: GeometrySandboxInputs = {
  gap: 48,
  detail: 46,
  layer: 54,
  resonance: 42,
};

const CUE_STYLES: Record<GeometryCueLevel, { label: string; color: string; icon: string }> = {
  clear: {
    label: "CLEAR",
    color: "border-emerald-500/25 bg-emerald-500/10 text-emerald-300",
    icon: "bg-emerald-400",
  },
  watch: {
    label: "WATCH",
    color: "border-amber-400/25 bg-amber-400/10 text-amber-200",
    icon: "bg-amber-300",
  },
  review: {
    label: "REVIEW",
    color: "border-rose-400/25 bg-rose-400/10 text-rose-200",
    icon: "bg-rose-400",
  },
};

function makeWavePath(index: number, count: number, left: number, right: number, strength: number) {
  const baseline = 96 + ((index + 1) / (count + 1)) * 220;
  const amplitude = 3 + strength * 0.1;
  const cycles = 1 + (index % 4);
  const points = Array.from({ length: 49 }, (_, pointIndex) => {
    const progress = pointIndex / 48;
    const x = left + (right - left) * progress;
    const y = baseline + Math.sin(progress * Math.PI * 2 * cycles + index * 0.45) * amplitude;
    return `${pointIndex === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
  });
  return points.join(" ");
}

const GeometryPhysicsSandbox = () => {
  const [inputs, setInputs] = useState(INITIAL_INPUTS);
  const [lens, setLens] = useState<ViewLens>("reference");
  const model = useMemo(() => getGeometrySandboxModel(inputs), [inputs]);

  const center = 360;
  const halfGap = 88 + inputs.gap * 1.16;
  const leftBoundary = center - halfGap;
  const rightBoundary = center + halfGap;
  const plateWidth = 8 + inputs.layer * 0.1;
  const isConcept = lens === "concept";
  const lineColor = isConcept ? "#FFD700" : "#B87333";

  const updateInput = (key: keyof GeometrySandboxInputs, value: number) => {
    setInputs((current) => ({ ...current, [key]: value }));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55 }}
      className="relative mx-auto max-w-[1100px] overflow-hidden border border-regulus-copper/25 bg-[rgba(10,10,10,0.72)] p-5 backdrop-blur-[25px] md:p-8"
    >
      <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-regulus-gold/5 blur-3xl" />
      <div className="relative">
        <div className="mb-6 flex flex-col gap-4 border-b border-regulus-copper/15 pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 border border-regulus-gold/20 bg-regulus-gold/5 px-3 py-1 font-share-tech text-[0.62rem] uppercase tracking-[0.18em] text-regulus-gold">
              <Activity className="h-3.5 w-3.5" aria-hidden="true" />
              Interactive concept study
            </div>
            <h2 className="font-orbitron text-xl tracking-[0.08em] text-regulus-gold md:text-2xl">
              GEOMETRY <span className="text-regulus-copper">→</span> PHYSICS
            </h2>
            <p className="mt-2 max-w-2xl font-share-tech text-sm leading-relaxed text-regulus-text-dim">
              Adjust the geometry and watch the cavity sketch, mode illustration, and review cues respond together.
            </p>
          </div>

          <div className="shrink-0 border border-regulus-gold/20 bg-black/40 p-1" role="group" aria-label="Illustration lens">
            <button
              type="button"
              aria-pressed={lens === "reference"}
              onClick={() => setLens("reference")}
              className={`px-3 py-2 font-share-tech text-xs tracking-wide transition-colors ${
                lens === "reference" ? "bg-regulus-gold text-black" : "text-regulus-text-dim hover:text-regulus-gold"
              }`}
            >
              Reference
            </button>
            <button
              type="button"
              aria-pressed={lens === "concept"}
              onClick={() => setLens("concept")}
              className={`px-3 py-2 font-share-tech text-xs tracking-wide transition-colors ${
                lens === "concept" ? "bg-regulus-gold text-black" : "text-regulus-text-dim hover:text-regulus-gold"
              }`}
            >
              Regulus concept
            </button>
          </div>
        </div>

        <div className="grid gap-5 lg:grid-cols-[minmax(0,1.2fr)_minmax(300px,0.8fr)]">
          <div className="min-w-0 border border-regulus-copper/15 bg-black/35 p-3 md:p-5">
            <div className="mb-3 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 font-orbitron text-[0.62rem] tracking-[0.16em] text-regulus-copper-trace">
                <Waves className="h-4 w-4" aria-hidden="true" />
                LIVE GEOMETRY VIEW
              </div>
              <span className="font-share-tech text-[0.62rem] uppercase tracking-wider text-regulus-text-dim/70">
                {isConcept ? "Nested geometry lens" : "Boundary reference lens"}
              </span>
            </div>

            <div className="overflow-hidden border border-regulus-copper/10 bg-[#08090c]">
              <svg
                viewBox="0 0 720 390"
                role="img"
                aria-labelledby="geometry-sandbox-title geometry-sandbox-description"
                className="block h-auto w-full"
              >
                <title id="geometry-sandbox-title">Interactive cavity geometry illustration</title>
                <desc id="geometry-sandbox-description">
                  The cavity boundaries, layered profile, and illustrative field bands respond to the controls. This is not solver output.
                </desc>
                <defs>
                  <pattern id="sandbox-grid" width="28" height="28" patternUnits="userSpaceOnUse">
                    <path d="M 28 0 L 0 0 0 28" fill="none" stroke="rgba(184,115,51,0.08)" strokeWidth="1" />
                  </pattern>
                  <linearGradient id="sandbox-field" x1="0" x2="1">
                    <stop offset="0" stopColor="#B87333" stopOpacity="0.08" />
                    <stop offset="0.5" stopColor={lineColor} stopOpacity="0.16" />
                    <stop offset="1" stopColor="#B87333" stopOpacity="0.08" />
                  </linearGradient>
                  <linearGradient id="sandbox-plate" x1="0" x2="1">
                    <stop offset="0" stopColor="#B87333" stopOpacity="0.12" />
                    <stop offset="0.5" stopColor="#FFD700" stopOpacity="0.72" />
                    <stop offset="1" stopColor="#B87333" stopOpacity="0.12" />
                  </linearGradient>
                  <clipPath id="sandbox-cavity-clip">
                    <rect x={leftBoundary} y="72" width={rightBoundary - leftBoundary} height="252" />
                  </clipPath>
                </defs>

                <rect width="720" height="390" fill="#08090c" />
                <rect width="720" height="390" fill="url(#sandbox-grid)" />
                <ellipse cx="360" cy="196" rx={halfGap + 45} ry="148" fill="url(#sandbox-field)" />
                <line x1="34" y1="196" x2="686" y2="196" stroke="rgba(255,215,0,0.12)" strokeDasharray="3 9" />

                <g clipPath="url(#sandbox-cavity-clip)" fill="none">
                  {Array.from({ length: model.modeBandCount }, (_, index) => (
                    <path
                      key={`band-${index}`}
                      d={makeWavePath(index, model.modeBandCount, leftBoundary + 5, rightBoundary - 5, inputs.resonance)}
                      stroke={lineColor}
                      strokeOpacity={0.24 + (index % 3) * 0.12}
                      strokeWidth={index % 3 === 0 ? 1.8 : 1.1}
                    />
                  ))}
                </g>

                <rect x={leftBoundary - plateWidth / 2} y="70" width={plateWidth} height="254" fill="url(#sandbox-plate)" />
                <rect x={rightBoundary - plateWidth / 2} y="70" width={plateWidth} height="254" fill="url(#sandbox-plate)" />
                <line x1={leftBoundary} y1="64" x2={leftBoundary} y2="330" stroke="#FFD700" strokeOpacity="0.8" strokeWidth="1" />
                <line x1={rightBoundary} y1="64" x2={rightBoundary} y2="330" stroke="#FFD700" strokeOpacity="0.8" strokeWidth="1" />

                {Array.from({ length: isConcept ? model.facetCount : 1 }, (_, index) => {
                  const inset = 8 + index * 5;
                  const top = 108 + index * 31;
                  return (
                    <g key={`facet-${index}`} fill="none" stroke={lineColor} strokeOpacity={isConcept ? 0.55 : 0.3}>
                      <path d={`M ${leftBoundary + inset} ${top} h ${10 + inputs.layer * 0.04} v 18 h -${10 + inputs.layer * 0.04}`} />
                      <path d={`M ${rightBoundary - inset} ${top} h -${10 + inputs.layer * 0.04} v 18 h ${10 + inputs.layer * 0.04}`} />
                    </g>
                  );
                })}

                <text x="34" y="355" fill="rgba(255,255,255,0.5)" fontFamily="Share Tech Mono, monospace" fontSize="10" letterSpacing="2">
                  BOUNDARY A
                </text>
                <text x="360" y="355" textAnchor="middle" fill="rgba(255,255,255,0.45)" fontFamily="Share Tech Mono, monospace" fontSize="10" letterSpacing="2">
                  ILLUSTRATIVE FIELD BANDS
                </text>
                <text x="686" y="355" textAnchor="end" fill="rgba(255,255,255,0.5)" fontFamily="Share Tech Mono, monospace" fontSize="10" letterSpacing="2">
                  BOUNDARY B
                </text>
              </svg>
            </div>
            <p className="mt-3 flex items-start gap-2 font-share-tech text-[0.68rem] leading-relaxed text-regulus-text-dim/80">
              <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-regulus-copper-trace" aria-hidden="true" />
              The lens changes the sketch, not the underlying equations. Neither view predicts propulsion or validated performance.
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-2 font-orbitron text-[0.62rem] tracking-[0.16em] text-regulus-copper-trace">
              <Layers3 className="h-4 w-4" aria-hidden="true" />
              GEOMETRY CONTROLS
            </div>
            <div className="space-y-4">
              <SandboxSlider
                id="sandbox-gap"
                label="Gap spacing"
                icon={<MoveHorizontal className="h-4 w-4" aria-hidden="true" />}
                minLabel="Closer"
                maxLabel="Wider"
                value={inputs.gap}
                valueLabel={model.labels.gap}
                onChange={(value) => updateInput("gap", value)}
              />
              <SandboxSlider
                id="sandbox-detail"
                label="Geometry detail"
                icon={<Layers3 className="h-4 w-4" aria-hidden="true" />}
                minLabel="Simple"
                maxLabel="Detailed"
                value={inputs.detail}
                valueLabel={model.labels.detail}
                onChange={(value) => updateInput("detail", value)}
              />
              <SandboxSlider
                id="sandbox-layer"
                label="Layer profile"
                icon={<Layers3 className="h-4 w-4" aria-hidden="true" />}
                minLabel="Slim"
                maxLabel="Thick"
                value={inputs.layer}
                valueLabel={model.labels.layer}
                onChange={(value) => updateInput("layer", value)}
              />
              <SandboxSlider
                id="sandbox-resonance"
                label="Resonance emphasis"
                icon={<Activity className="h-4 w-4" aria-hidden="true" />}
                minLabel="Subtle"
                maxLabel="Strong"
                value={inputs.resonance}
                valueLabel={model.labels.resonance}
                onChange={(value) => updateInput("resonance", value)}
              />
            </div>
          </div>
        </div>

        <div className="mt-6 border-t border-regulus-copper/15 pt-5">
          <div className="mb-3 flex items-center gap-2 font-orbitron text-[0.62rem] tracking-[0.16em] text-regulus-copper-trace">
            <ShieldAlert className="h-4 w-4" aria-hidden="true" />
            DESIGN REVIEW CUES
          </div>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {model.cues.map((cue) => {
              const style = CUE_STYLES[cue.level];
              return (
                <div key={cue.id} className="border border-regulus-copper/15 bg-black/35 p-3">
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <span className="font-share-tech text-xs text-regulus-text">{cue.title}</span>
                    <span className={`inline-flex items-center gap-1.5 border px-2 py-0.5 font-share-tech text-[0.58rem] tracking-[0.1em] ${style.color}`}>
                      <span className={`h-1.5 w-1.5 rounded-full ${style.icon}`} aria-hidden="true" />
                      {style.label}
                    </span>
                  </div>
                  <p className="font-share-tech text-[0.66rem] leading-relaxed text-regulus-text-dim">{cue.note}</p>
                </div>
              );
            })}
          </div>
          <p className="mt-4 text-center font-share-tech text-[0.62rem] leading-relaxed text-regulus-text-dim/65">
            Review cues are visual heuristics only—not measured manufacturing limits, a physical solver, or engineering sign-off.
          </p>
        </div>
      </div>
    </motion.div>
  );
};

function SandboxSlider({
  id,
  label,
  icon,
  minLabel,
  maxLabel,
  value,
  valueLabel,
  onChange,
}: {
  id: string;
  label: string;
  icon: React.ReactNode;
  minLabel: string;
  maxLabel: string;
  value: number;
  valueLabel: string;
  onChange: (value: number) => void;
}) {
  return (
    <div className="border border-regulus-copper/15 bg-black/35 px-3 py-3">
      <div className="mb-1 flex items-center justify-between gap-3">
        <label htmlFor={id} className="flex items-center gap-2 font-share-tech text-xs tracking-wide text-regulus-text-dim">
          <span className="text-regulus-gold">{icon}</span>
          {label}
        </label>
        <span className="font-orbitron text-[0.58rem] uppercase tracking-wider text-regulus-gold">{valueLabel}</span>
      </div>
      <input
        id={id}
        type="range"
        min="0"
        max="100"
        step="1"
        value={value}
        aria-valuetext={valueLabel}
        onChange={(event) => onChange(Number(event.currentTarget.value))}
        className="w-full cursor-pointer accent-[hsl(51,100%,50%)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-regulus-gold"
      />
      <div className="mt-0.5 flex justify-between font-share-tech text-[0.58rem] uppercase tracking-wider text-regulus-text-dim/55">
        <span>{minLabel}</span>
        <span>{maxLabel}</span>
      </div>
    </div>
  );
}

export default GeometryPhysicsSandbox;