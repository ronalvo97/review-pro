import { describe, it, expect } from "vitest";
import { getGeometrySandboxModel } from "@/lib/geometry-sandbox-model";

describe("example", () => {
  it("should pass", () => {
    expect(true).toBe(true);
  });

  it("changes the illustrative field pattern as the gap opens", () => {
    const close = getGeometrySandboxModel({ gap: 0, detail: 50, layer: 50, resonance: 50 });
    const open = getGeometrySandboxModel({ gap: 100, detail: 50, layer: 50, resonance: 50 });

    expect(open.modeBandCount).toBeGreaterThan(close.modeBandCount);
    expect(close.labels.gap).toBe("Close");
    expect(open.labels.gap).toBe("Open");
  });

  it("raises review cues for dense patterns and strong resonance emphasis", () => {
    const model = getGeometrySandboxModel({ gap: 50, detail: 100, layer: 50, resonance: 100 });

    expect(model.cues.find((cue) => cue.id === "detail")?.level).toBe("review");
    expect(model.cues.find((cue) => cue.id === "thermal")?.level).toBe("review");
  });
});
