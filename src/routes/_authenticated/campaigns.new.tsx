import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { Sparkles, Loader2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/campaigns/new")({
  head: () => ({ meta: [{ title: "Nouvelle campagne · CampaignFlow" }] }),
  component: NewCampaign,
});

const channels = ["Email", "WhatsApp", "Instagram", "Facebook", "LinkedIn", "TikTok"];

function NewCampaign() {
  const { user } = Route.useRouteContext();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [objective, setObjective] = useState("");
  const [audience, setAudience] = useState("");
  const [picked, setPicked] = useState<string[]>(["Email"]);
  const [loading, setLoading] = useState(false);

  const toggle = (c: string) =>
    setPicked((p) => (p.includes(c) ? p.filter((x) => x !== c) : [...p, c]));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Persistence not yet wired — simulate
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);
    toast.success("Brouillon de campagne enregistré (démo)");
    navigate({ to: "/campaigns" });
  };

  return (
    <DashboardShell
      user={user}
      title="Nouvelle campagne"
      subtitle="Décrivez votre objectif — l'IA construit la campagne pour vous."
    >
      <form onSubmit={handleSubmit} className="mx-auto max-w-3xl space-y-6">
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
              <Input id="name" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Lancement collection été" />
            </div>
            <div>
              <Label htmlFor="objective">Objectif marketing</Label>
              <textarea
                id="objective"
                required
                value={objective}
                onChange={(e) => setObjective(e.target.value)}
                rows={4}
                placeholder="Ex : générer 200 leads qualifiés pour notre nouveau produit auprès des PME au Togo."
                className="mt-1 flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
            </div>
            <div>
              <Label htmlFor="audience">Audience cible</Label>
              <Input id="audience" value={audience} onChange={(e) => setAudience(e.target.value)} placeholder="Femmes 25-40, urbaines, intéressées par la beauté" />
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
            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            <Sparkles className="mr-2 h-4 w-4" /> Générer avec l'IA
          </Button>
        </div>
      </form>
    </DashboardShell>
  );
}
