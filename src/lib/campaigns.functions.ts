import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

const InputSchema = z.object({
  name: z.string().trim().min(1).max(120),
  objective: z.string().trim().min(10).max(2000),
  audience: z.string().trim().max(500).optional().default(""),
  channels: z.array(z.string().min(1).max(40)).min(1).max(10),
});

export const createCampaign = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: unknown) => InputSchema.parse(data))
  .handler(async ({ data, context }) => {
    const { supabase, userId } = context;
    const { generateCampaignContent } = await import("./campaigns.server");
    const result = await generateCampaignContent(data);
    const ai = result.ok ? result.content : null;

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
    return {
      id: row.id as string,
      generated: !!ai,
      aiError: result.ok ? null : result.error,
    };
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
