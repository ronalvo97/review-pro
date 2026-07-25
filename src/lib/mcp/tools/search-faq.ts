import { defineTool } from "@lovable.dev/mcp-js";
import { checkOwner, deny } from "../owner";
import { z } from "zod";

const FAQ = [
  {
    question: "What is the Casimir effect and how does it create thrust?",
    answer:
      "The Casimir effect is a well-established quantum phenomenon where conducting surfaces in a vacuum experience a measurable force due to restricted vacuum fluctuations between them. Regulus uses engineered fractal geometry to create a spatial gradient in this force, producing a net directional thrust without expelling any propellant mass.",
  },
  {
    question: "Why seven outputs from one chip?",
    answer:
      "The same reactive field that generates thrust also produces six other outputs as natural consequences of the underlying physics: electricity harvesting, coherent EM radiation, thermal management, precision sensing, geometry-encoded computation, and at sufficient field densities, measurable spacetime effects.",
  },
  {
    question: "What is a Menger sponge and why use it?",
    answer:
      "A Menger sponge is a mathematical fractal built by recursively removing material from a solid cube. Each recursion increases surface area while keeping self-similar geometry across scales, creating a hierarchy of cavity sizes that couple to vacuum fluctuations across a broad frequency spectrum.",
  },
  {
    question: "How is this different from the EmDrive?",
    answer:
      "The EmDrive claimed thrust from a sealed microwave cavity with no clear physical mechanism. Regulus operates on well-established Casimir physics, experimentally verified since 1997. The innovation is the engineering architecture that converts a symmetric phenomenon into a net directional output.",
  },
  {
    question: "What does endothermic propulsion mean?",
    answer:
      "In certain Regulus architectures, thermal energy in the crystal lattice is converted directly into directed mechanical motion, so chip temperature decreases during operation. Waste heat becomes fuel.",
  },
  {
    question: "How do you validate before building hardware?",
    answer:
      "VoidSim is a physics simulation platform that runs dozens of independent modules against every chip design, predicting known systematic error sources and comparing their magnitude against predicted outputs before any test hardware is built.",
  },
  {
    question: "What is a Chimera chip?",
    answer:
      "A Chimera chip combines different fractal geometries and materials within a single die, with each zone optimized for a specific function in the output chain. Geometry handles frequency multiplication, material handles vacuum coupling, and mixing them deliberately creates capabilities no single combination achieves alone.",
  },
  {
    question: "What is the current development status?",
    answer:
      "Regulus I is fabrication-ready with all seven outputs validated in simulation. Regulus II is in active development. Regulus III remains restricted due to operating parameters approaching extreme physical regimes. VoidSim validates all three architectures.",
  },
  {
    question: "What is the efficiency argument?",
    answer:
      "The input is electrical power and the output is mechanical momentum, drawn from the quantum vacuum rather than a consumable. Electrical energy extracts work from a reservoir that is everywhere and does not deplete.",
  },
];

export default defineTool({
  name: "search_faq",
  title: "Search the Kunstrike FAQ",
  description:
    "Search the public Kunstrike Void FAQ about Casimir physics, Regulus chips and VoidSim validation. Omit the query to get every entry.",
  inputSchema: {
    query: z.string().describe("Optional keyword to filter FAQ entries.").optional(),
  },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: ({ query }, ctx) => {
    const gate = checkOwner(ctx);
    if (!gate.ok) return deny(gate.reason);
    const q = query?.trim().toLowerCase();
    const results = q
      ? FAQ.filter((f) => f.question.toLowerCase().includes(q) || f.answer.toLowerCase().includes(q))
      : FAQ;
    return {
      content: [{ type: "text" as const, text: JSON.stringify(results, null, 2) }],
      structuredContent: { results },
    };
  },
});
