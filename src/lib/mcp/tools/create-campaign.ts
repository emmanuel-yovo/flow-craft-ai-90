import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { supabaseForUser } from "../supabase";

export default defineTool({
  name: "create_campaign",
  title: "Créer une campagne",
  description: "Crée une nouvelle campagne marketing (brouillon) pour l'utilisateur connecté.",
  inputSchema: {
    name: z.string().trim().min(1).max(120).describe("Nom de la campagne."),
    objective: z.string().trim().min(10).max(2000).describe("Objectif détaillé de la campagne."),
    audience: z.string().trim().max(500).optional().describe("Audience ciblée."),
    channels: z
      .array(z.string().min(1).max(40))
      .min(1)
      .max(10)
      .describe("Canaux : Email, WhatsApp, Instagram, Facebook, LinkedIn, TikTok."),
  },
  annotations: { readOnlyHint: false, destructiveHint: false, openWorldHint: false },
  handler: async ({ name, objective, audience, channels }, ctx) => {
    if (!ctx.isAuthenticated()) {
      return { content: [{ type: "text", text: "Not authenticated" }], isError: true };
    }
    const supabase = supabaseForUser(ctx);
    const { data, error } = await supabase
      .from("campaigns")
      .insert({
        user_id: ctx.getUserId()!,
        name,
        objective,
        audience: audience || null,
        channels,
        status: "draft",
      })
      .select("id, name, status, channels, created_at")
      .single();

    if (error) return { content: [{ type: "text", text: error.message }], isError: true };
    return {
      content: [{ type: "text", text: JSON.stringify(data) }],
      structuredContent: { campaign: data },
    };
  },
});
