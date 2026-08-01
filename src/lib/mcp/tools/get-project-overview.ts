import { defineTool } from "@lovable.dev/mcp-js";
import { checkOwner, deny } from "../owner";

const OVERVIEW = {
  company: "Kunstrike Void",
  tagline: "Propulsion through geometry.",
  products: [
    {
      name: "Regulus",
      kind: "Semiconductor architecture",
      description:
        "A family of chips that use engineered fractal geometry to couple into quantum vacuum fluctuations, producing propellantless thrust plus six further outputs from the same die.",
      url: "https://kunstrike-void.lovable.app/regulus",
    },
    {
      name: "VoidSim",
      kind: "Thrust-aware EDA platform",
      description:
        "A physics simulation and design-automation platform that validates every chip architecture across all output channels and predicts systematic error sources before hardware exists.",
      url: "https://kunstrike-void.lovable.app/regulus#voidsim",
    },
  ],
  sevenOutputs: [
    "Propellantless thrust",
    "Vacuum energy harvesting",
    "Coherent electromagnetic radiation",
    "Thermal management",
    "Precision sensing",
    "Geometry-encoded computation",
    "Field-density spacetime effects",
  ],
  waitlist: "https://kunstrike-void.lovable.app/about",
};

export default defineTool({
  name: "get_project_overview",
  title: "Get Kunstrike Void overview",
  description:
    "Get a high-level overview of Kunstrike Void: the company, the Regulus chip program, the VoidSim platform and the seven output types.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: (_input, ctx) => {
    const gate = checkOwner(ctx);
    if (!gate.ok) return deny(gate.reason);
    return {
    content: [{ type: "text" as const, text: JSON.stringify(OVERVIEW, null, 2) }],
    structuredContent: OVERVIEW,
    };
  },
});
