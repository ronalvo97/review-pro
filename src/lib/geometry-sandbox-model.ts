export interface GeometrySandboxInputs {
  gap: number;
  detail: number;
  layer: number;
  resonance: number;
}

export type GeometryCueLevel = "clear" | "watch" | "review";

export interface GeometryReviewCue {
  id: string;
  title: string;
  level: GeometryCueLevel;
  note: string;
}

const clamp = (value: number) => Math.min(100, Math.max(0, value));

const rangeLabel = (value: number, low: string, middle: string, high: string) => {
  if (value < 34) return low;
  if (value < 68) return middle;
  return high;
};

export function getGeometrySandboxModel(inputs: GeometrySandboxInputs) {
  const gap = clamp(inputs.gap);
  const detail = clamp(inputs.detail);
  const layer = clamp(inputs.layer);
  const resonance = clamp(inputs.resonance);

  const spacingLevel: GeometryCueLevel = gap < 28 ? "review" : gap < 58 ? "watch" : "clear";
  const detailLevel: GeometryCueLevel = detail > 76 ? "review" : detail > 50 ? "watch" : "clear";
  const resonanceLevel: GeometryCueLevel = resonance > 78 ? "review" : resonance > 54 ? "watch" : "clear";
  const layerLevel: GeometryCueLevel = layer < 18 || layer > 84 ? "watch" : "clear";

  return {
    labels: {
      gap: rangeLabel(gap, "Close", "Balanced", "Open"),
      detail: rangeLabel(detail, "Simple", "Layered", "Dense"),
      layer: rangeLabel(layer, "Slim", "Balanced", "Thick"),
      resonance: rangeLabel(resonance, "Subtle", "Moderate", "Strong"),
    },
    // These are drawing primitives, not solved or measured physical modes.
    modeBandCount: 2 + Math.round(gap / 25) + Math.round(detail / 50),
    facetCount: 1 + Math.round(detail / 34),
    cues: [
      {
        id: "spacing",
        title: "Clearance cue",
        level: spacingLevel,
        note:
          spacingLevel === "review"
            ? "Close spacing emphasized; inspect in a real design."
            : spacingLevel === "watch"
              ? "Spacing deserves a closer design review."
              : "More open spacing in this sketch.",
      },
      {
        id: "detail",
        title: "Pattern complexity",
        level: detailLevel,
        note:
          detailLevel === "review"
            ? "Dense geometry emphasized; review process feasibility."
            : detailLevel === "watch"
              ? "Layered geometry emphasized in this view."
              : "A simpler pattern is shown.",
      },
      {
        id: "layer",
        title: "Layer profile",
        level: layerLevel,
        note:
          layerLevel === "watch"
            ? "An edge-of-range profile is emphasized; inspect the stack."
            : "A balanced profile is shown in this sketch.",
      },
      {
        id: "thermal",
        title: "Thermal attention",
        level: resonanceLevel,
        note:
          resonanceLevel === "review"
            ? "Strong resonance emphasis; thermal review is required."
            : resonanceLevel === "watch"
              ? "Keep thermal behavior in view."
              : "No extra thermal emphasis in this illustration.",
      },
    ] satisfies GeometryReviewCue[],
  };
}