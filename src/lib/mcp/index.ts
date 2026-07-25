import { auth, defineMcp } from "@lovable.dev/mcp-js";
import listChipArchitectures from "./tools/list-chip-architectures";
import searchFaq from "./tools/search-faq";
import getProjectOverview from "./tools/get-project-overview";

const projectRef = import.meta.env.VITE_SUPABASE_PROJECT_ID ?? "project-ref-unset";

export default defineMcp({
  name: "kunstrike-void-mcp",
  title: "Kunstrike Void MCP",
  version: "0.2.0",
  instructions:
    "Private tools for Kunstrike Void, restricted to the owner account. Use `get_project_overview` for company and product context, `list_chip_architectures` for the Regulus chip generations, and `search_faq` for questions about Casimir physics, endothermic propulsion or VoidSim validation.",
  auth: auth.oauth.issuer({
    issuer: `https://${projectRef}.supabase.co/auth/v1`,
    acceptedAudiences: "authenticated",
  }),
  tools: [getProjectOverview, listChipArchitectures, searchFaq],
});
