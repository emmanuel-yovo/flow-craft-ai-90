export type CampaignBrief = {
  name: string;
  objective: string;
  audience: string;
  channels: string[];
};

export type AIContent = {
  strategy: string;
  email: { subject: string; body: string };
  social_posts: { channel: string; content: string }[];
  schedule: { day: string; action: string }[];
};

export type GenerationResult =
  | { ok: true; content: AIContent }
  | { ok: false; error: string };

export async function generateCampaignContent(
  input: CampaignBrief,
): Promise<GenerationResult> {
  const key = process.env['LOVABLE_API_KEY'];
  if (!key) return { ok: false, error: "Service IA non configuré." };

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

  let res: Response;
  try {
    res = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Lovable-API-Key": key },
      body: JSON.stringify({
        model: "google/gemini-3.6-flash",
        messages: [
          { role: "system", content: "Tu génères du JSON strict, sans markdown, sans texte hors JSON." },
          { role: "user", content: prompt },
        ],
        response_format: { type: "json_object" },
      }),
    });
  } catch {
    return { ok: false, error: "Impossible de joindre le service IA. Réessayez." };
  }

  if (!res.ok) {
    const body = await res.text().catch(() => "");
    console.error("AI gateway error", res.status, body);
    if (res.status === 429) return { ok: false, error: "Trop de requêtes IA. Patientez quelques secondes puis réessayez." };
    if (res.status === 402) return { ok: false, error: "Crédits IA épuisés. Ajoutez des crédits pour générer des campagnes." };
    if (res.status === 401 || res.status === 403) return { ok: false, error: "Accès au service IA refusé." };
    return { ok: false, error: "Le service IA a renvoyé une erreur. Réessayez." };
  }

  const data = (await res.json().catch(() => null)) as
    | { choices?: { message?: { content?: string } }[] }
    | null;
  const content = data?.choices?.[0]?.message?.content;
  if (!content) return { ok: false, error: "Réponse IA vide." };

  try {
    const parsed = JSON.parse(content) as AIContent;
    if (!parsed?.strategy) return { ok: false, error: "Réponse IA incomplète." };
    return { ok: true, content: parsed };
  } catch {
    return { ok: false, error: "Réponse IA illisible." };
  }
}
