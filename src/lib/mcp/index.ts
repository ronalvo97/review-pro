import { defineMcp } from "@lovable.dev/mcp-js";
import listChipArchitectures from "./tools/list-chip-architectures";
import searchFaq from "./tools/search-faq";
import getProjectOverview from "./tools/get-project-overview";

export default defineMcp({
  name: "kunstrike-void-mcp",
  title: "Kunstrike Void MCP",
  version: "0.1.0",
  instructions:
    "Public tools for Kunstrike Void. Use `get_project_overview` for company and product context, `list_chip_architectures` for the Regulus chip generations, and `search_faq` for questions about Casimir physics, endothermic propulsion or VoidSim validation.",
  tools: [getProjectOverview, listChipArchitectures, searchFaq],
});
