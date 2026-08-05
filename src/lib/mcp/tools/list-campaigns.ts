import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { supabaseForUser } from "../supabase";

export default defineTool({
  name: "list_campaigns",
  title: "Lister les campagnes",
  description: "Liste les campagnes marketing de l'utilisateur connecté (nom, objectif, canaux, statut).",
  inputSchema: {
    limit: z.number().int().min(1).max(100).default(20).describe("Nombre maximum de campagnes à retourner."),
    status: z.string().optional().describe("Filtrer par statut, par exemple 'draft' ou 'ready'."),
  },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: async ({ limit, status }, ctx) => {
    if (!ctx.isAuthenticated()) {
      return { content: [{ type: "text", text: "Not authenticated" }], isError: true };
    }
    const supabase = supabaseForUser(ctx);
    let query = supabase
      .from("campaigns")
      .select("id, name, objective, audience, channels, status, created_at")
      .order("created_at", { ascending: false })
      .limit(limit ?? 20);
    if (status) query = query.eq("status", status);

    const { data, error } = await query;
    if (error) return { content: [{ type: "text", text: error.message }], isError: true };
    return {
      content: [{ type: "text", text: JSON.stringify(data ?? []) }],
      structuredContent: { campaigns: data ?? [] },
    };
  },
});
