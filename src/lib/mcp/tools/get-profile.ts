import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { supabaseForUser } from "../supabase";

export default defineTool({
  name: "get_profile",
  title: "Profil de l'utilisateur",
  description: "Retourne le profil CampaignFlow de l'utilisateur connecté (nom, entreprise).",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: async (_input, ctx) => {
    if (!ctx.isAuthenticated()) {
      return { content: [{ type: "text", text: "Not authenticated" }], isError: true };
    }
    const supabase = supabaseForUser(ctx);
    const { data, error } = await supabase
      .from("profiles")
      .select("full_name, company_name, avatar_url, created_at")
      .maybeSingle();
    if (error) return { content: [{ type: "text", text: error.message }], isError: true };
    return {
      content: [{ type: "text", text: JSON.stringify({ email: ctx.getUserEmail(), ...(data ?? {}) }) }],
      structuredContent: { profile: { email: ctx.getUserEmail(), ...(data ?? {}) } },
    };
  },
});

export const _unusedZod = z;
