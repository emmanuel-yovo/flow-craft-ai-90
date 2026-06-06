import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

const InputSchema = z.object({
  name: z.string().trim().min(1).max(120),
  objective: z.string().trim().min(10).max(2000),
  audience: z.string().trim().max(500).optional().default(""),
  channels: z.array(z.string().min(1).max(40)).min(1).max(10),
});

type AIContent = {
  strategy: string;
  email: { subject: string; body: string };
  social_posts: { channel: string; content: string }[];
  schedule: { day: string; action: string }[];
};

async function generateWithAI(input: z.infer<typeof InputSchema>): Promise<AIContent | null> {
  const key = process.env.LOVABLE_API_KEY;
  if (!key) return null;

  const prompt = `Tu es un expert en marketing. Génère une campagne marketing complète en français pour ce brief :

Nom : ${input.name}
Objectif : ${input.objective}
Audience : ${input.audience || "non précisée"}
Canaux : ${input.channels.join(", ")}

Réponds en JSON strict avec ce schéma :
{
  "strategy": "string (3-5 phrases résumant la stratégie)",
  "email": { "subject": "string", "body": "string (corps complet de l'email)" },
  "social_posts": [ { "channel": "Email|WhatsApp|Instagram|Facebook|LinkedIn|TikTok", "content": "string" } ],
  "schedule": [ { "day": "Jour 1", "action": "string" } ]
}
Génère un post pour chaque canal demandé et un calendrier sur 7 jours.`;

  const res = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
    body: JSON.stringify({
      model: "google/gemini-2.5-flash",
      messages: [
        { role: "system", content: "Tu génères du JSON strict, sans markdown, sans texte hors JSON." },
        { role: "user", content: prompt },
      ],
      response_format: { type: "json_object" },
    }),
  });

  if (!res.ok) {
    console.error("AI gateway error", res.status, await res.text().catch(() => ""));
    return null;
  }
  const data = await res.json();
  const content = data?.choices?.[0]?.message?.content;
  if (!content) return null;
  try {
    return JSON.parse(content) as AIContent;
  } catch {
    return null;
  }
}

export const createCampaign = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: unknown) => InputSchema.parse(data))
  .handler(async ({ data, context }) => {
    const { supabase, userId } = context;
    const ai = await generateWithAI(data);

    const { data: row, error } = await supabase
      .from("campaigns")
      .insert({
        user_id: userId,
        name: data.name,
        objective: data.objective,
        audience: data.audience || null,
        channels: data.channels,
        status: ai ? "ready" : "draft",
        ai_content: ai ?? null,
      })
      .select("id")
      .single();

    if (error) throw new Error(error.message);
    return { id: row.id, generated: !!ai };
  });

export const listCampaigns = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data, error } = await context.supabase
      .from("campaigns")
      .select("id, name, objective, channels, status, created_at")
      .order("created_at", { ascending: false });
    if (error) throw new Error(error.message);
    return data ?? [];
  });

export const getCampaign = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: unknown) => z.object({ id: z.string().uuid() }).parse(data))
  .handler(async ({ data, context }) => {
    const { data: row, error } = await context.supabase
      .from("campaigns")
      .select("*")
      .eq("id", data.id)
      .maybeSingle();
    if (error) throw new Error(error.message);
    return row;
  });

export const deleteCampaign = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: unknown) => z.object({ id: z.string().uuid() }).parse(data))
  .handler(async ({ data, context }) => {
    const { error } = await context.supabase.from("campaigns").delete().eq("id", data.id);
    if (error) throw new Error(error.message);
    return { ok: true };
  });
