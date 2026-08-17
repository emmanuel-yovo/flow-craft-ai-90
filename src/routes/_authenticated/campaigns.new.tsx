import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { Sparkles, Loader2, ArrowLeft, Wand2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useServerFn } from "@tanstack/react-start";
import { createCampaign } from "@/lib/campaigns.functions";

export const Route = createFileRoute("/_authenticated/campaigns/new")({
  head: () => ({ meta: [{ title: "Nouvelle campagne · CampaignFlow" }] }),
  component: NewCampaign,
});

const channels = ["Email", "WhatsApp", "Instagram", "Facebook", "LinkedIn", "TikTok"];

const presets = [
  {
    label: "Lancer un nouveau produit",
    objective: "Annoncer le lancement de notre nouveau produit, générer 200 leads qualifiés et 50 ventes le premier mois.",
    audience: "Clients existants et prospects intéressés par nos produits, 25-45 ans",
  },
  {
    label: "Promotion saisonnière",
    objective: "Booster les ventes pendant la période des soldes avec -20% sur toute la collection. Objectif : doubler le CA habituel.",
    audience: "Acheteurs réguliers et visiteurs récents du site",
  },
  {
    label: "Webinaire / événement",
    objective: "Recruter 300 inscrits à notre webinaire gratuit sur les stratégies marketing IA, prévu dans 2 semaines.",
    audience: "Marketeurs B2B, dirigeants de PME francophones",
  },
];

function NewCampaign() {
  const { user } = Route.useRouteContext();
  const navigate = useNavigate();
  const submit = useServerFn(createCampaign);

  const [name, setName] = useState("");
  const [objective, setObjective] = useState("");
  const [audience, setAudience] = useState("");
  const [picked, setPicked] = useState<string[]>(["Email"]);
  const [loading, setLoading] = useState(false);

  const toggle = (c: string) =>
    setPicked((p) => (p.includes(c) ? p.filter((x) => x !== c) : [...p, c]));

  const applyPreset = (p: (typeof presets)[number]) => {
    setObjective(p.objective);
    setAudience(p.audience);
    if (!name) setName(p.label);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (picked.length === 0) return toast.error("Sélectionnez au moins un canal");
    if (objective.trim().length < 10) return toast.error("Décrivez l'objectif (10 caractères min.)");

    setLoading(true);
    try {
      const res = await submit({
        data: { name: name.trim(), objective: objective.trim(), audience: audience.trim(), channels: picked },
      });
      if (res.generated) {
        toast.success("Campagne générée par l'IA ✨");
      } else {
        toast.warning(res.aiError ?? "Campagne enregistrée en brouillon", {
          description: "Le contenu IA n'a pas pu être généré — la campagne est en brouillon.",
        });
      }

      navigate({ to: "/campaigns/$id", params: { id: res.id } });
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Erreur lors de la création";
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardShell
      user={user}
      title="Nouvelle campagne"
      subtitle="Décrivez votre objectif — l'IA construit la campagne pour vous."
      actions={
        <Button variant="outline" onClick={() => navigate({ to: "/campaigns" })}>
          <ArrowLeft className="mr-2 h-4 w-4" /> Retour
        </Button>
      }
    >
      <form onSubmit={handleSubmit} className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-[1fr_280px]">
        <div className="space-y-6">
          <div className="rounded-2xl border border-border bg-card p-6 shadow-card">
            <div className="mb-4 flex items-center gap-2">
              <div className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-brand text-white">
                <Sparkles className="h-4 w-4" />
              </div>
              <h2 className="font-display text-lg font-semibold">Brief de campagne</h2>
            </div>
            <div className="space-y-4">
              <div>
                <Label htmlFor="name">Nom de la campagne</Label>
                <Input
                  id="name"
                  required
                  maxLength={120}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Lancement collection été"
                />
              </div>
              <div>
                <Label htmlFor="objective">Objectif marketing</Label>
                <textarea
                  id="objective"
                  required
                  value={objective}
                  onChange={(e) => setObjective(e.target.value)}
                  rows={5}
                  maxLength={2000}
                  placeholder="Ex : générer 200 leads qualifiés pour notre nouveau produit auprès des PME au Togo."
                  className="mt-1 flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
                <p className="mt-1 text-xs text-muted-foreground">
                  {objective.length}/2000 — soyez précis (audience, ton, ce qu'il faut éviter).
                </p>
              </div>
              <div>
                <Label htmlFor="audience">Audience cible</Label>
                <Input
                  id="audience"
                  maxLength={500}
                  value={audience}
                  onChange={(e) => setAudience(e.target.value)}
                  placeholder="Femmes 25-40, urbaines, intéressées par la beauté"
                />
              </div>
              <div>
                <Label>Canaux de diffusion</Label>
                <div className="mt-2 flex flex-wrap gap-2">
                  {channels.map((c) => {
                    const on = picked.includes(c);
                    return (
                      <button
                        type="button"
                        key={c}
                        onClick={() => toggle(c)}
                        className={`rounded-full border px-4 py-1.5 text-sm font-medium transition ${
                          on
                            ? "border-transparent bg-gradient-brand text-white shadow-soft"
                            : "border-border bg-card text-foreground hover:bg-surface"
                        }`}
                      >
                        {c}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-3">
            <Button type="button" variant="outline" onClick={() => navigate({ to: "/campaigns" })}>
              Annuler
            </Button>
            <Button type="submit" disabled={loading} className="bg-gradient-brand text-white hover:opacity-95">
              {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
              {loading ? "Génération en cours…" : "Générer avec l'IA"}
            </Button>
          </div>
        </div>

        <aside className="space-y-4">
          <div className="rounded-2xl border border-border bg-card p-5 shadow-card">
            <div className="flex items-center gap-2">
              <Wand2 className="h-4 w-4 text-primary" />
              <h3 className="font-display text-sm font-semibold">Modèles rapides</h3>
            </div>
            <div className="mt-3 space-y-2">
              {presets.map((p) => (
                <button
                  type="button"
                  key={p.label}
                  onClick={() => applyPreset(p)}
                  className="w-full rounded-lg border border-border bg-background p-3 text-left text-sm transition hover:border-primary hover:bg-surface"
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>
          <div className="rounded-2xl border border-dashed border-border bg-card p-5 text-xs text-muted-foreground shadow-card">
            L'IA générera : stratégie, email (objet + corps), un post par canal sélectionné, et un calendrier sur 7 jours.
          </div>
        </aside>
      </form>
    </DashboardShell>
  );
}
