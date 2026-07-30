import type { ToolContext } from "@lovable.dev/mcp-js";

/**
 * Owner-only gate. Only email addresses listed in the MCP_OWNER_EMAILS secret
 * (comma separated) may call the MCP tools, even if someone else obtains a
 * valid OAuth token for this app.
 */
export function checkOwner(ctx: ToolContext): { ok: true; reason?: undefined } | { ok: false; reason: string } {
  if (!ctx.isAuthenticated()) return { ok: false, reason: "Not authenticated." };

  const allowed = (process.env.MCP_OWNER_EMAILS ?? "")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);

  if (allowed.length === 0) {
    return { ok: false, reason: "MCP access is not configured for any owner account." };
  }

  const email = ctx.getUserEmail()?.toLowerCase();
  if (!email || !allowed.includes(email)) {
    return { ok: false, reason: "This account is not authorized to use these tools." };
  }
  return { ok: true };
}

export function deny(reason: string) {
  return { content: [{ type: "text" as const, text: reason }], isError: true };
}
