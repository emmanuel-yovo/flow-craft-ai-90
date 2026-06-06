import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { Plus, Megaphone, Search, Loader2, Trash2 } from "lucide-react";
import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { listCampaigns, deleteCampaign } from "@/lib/campaigns.functions";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/campaigns")({
  head: () => ({ meta: [{ title: "Campagnes · CampaignFlow" }] }),
  component: CampaignsPage,
});

const statusLabel: Record<string, { label: string; cls: string }> = {
  draft: { label: "Brouillon", cls: "bg-muted text-muted-foreground" },
  ready: { label: "Prête", cls: "bg-accent text-accent-foreground" },
  scheduled: { label: "Planifiée", cls: "bg-primary/10 text-primary" },
  sent: { label: "Envoyée", cls: "bg-primary text-primary-foreground" },
};

function CampaignsPage() {
  const { user } = Route.useRouteContext();
  const [query, setQuery] = useState("");
  const fetchCampaigns = useServerFn(listCampaigns);
  const removeCampaign = useServerFn(deleteCampaign);
  const qc = useQueryClient();

  const { data: campaigns = [], isLoading } = useQuery({
    queryKey: ["campaigns"],
    queryFn: () => fetchCampaigns(),
  });

  const del = useMutation({
    mutationFn: (id: string) => removeCampaign({ data: { id } }),
    onSuccess: () => {
      toast.success("Campagne supprimée");
      qc.invalidateQueries({ queryKey: ["campaigns"] });
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const filtered = campaigns.filter((c) =>
    c.name.toLowerCase().includes(query.toLowerCase()) ||
    c.objective.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <DashboardShell
      user={user}
      title="Campagnes"
      subtitle="Créez, planifiez et suivez toutes vos campagnes marketing."
      actions={
        <Button asChild className="bg-gradient-brand text-white hover:opacity-95">
          <Link to="/campaigns/new"><Plus className="mr-2 h-4 w-4" /> Nouvelle campagne</Link>
        </Button>
      }
    >
      <div className="mb-6 flex items-center gap-3">
        <div className="relative max-w-md flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Rechercher une campagne…"
            className="pl-9"
          />
        </div>
      </div>

      {isLoading ? (
        <div className="grid place-items-center py-20 text-muted-foreground">
          <Loader2 className="h-6 w-6 animate-spin" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border bg-card p-16 text-center shadow-card">
          <div className="mx-auto grid h-12 w-12 place-items-center rounded-xl bg-gradient-brand text-white shadow-soft">
            <Megaphone className="h-6 w-6" />
          </div>
          <h2 className="mt-4 font-display text-xl font-semibold">
            {campaigns.length === 0 ? "Aucune campagne pour le moment" : "Aucun résultat"}
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
            {campaigns.length === 0
              ? "Lancez votre première campagne en quelques minutes grâce à l'assistant IA."
              : "Essayez d'autres mots-clés."}
          </p>
          {campaigns.length === 0 && (
            <Button asChild className="mt-6 bg-gradient-brand text-white hover:opacity-95">
              <Link to="/campaigns/new"><Plus className="mr-2 h-4 w-4" /> Créer une campagne</Link>
            </Button>
          )}
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-card">
          <table className="w-full text-sm">
            <thead className="bg-surface text-xs uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="px-5 py-3 text-left font-medium">Nom</th>
                <th className="px-5 py-3 text-left font-medium">Canaux</th>
                <th className="px-5 py-3 text-left font-medium">Statut</th>
                <th className="px-5 py-3 text-left font-medium">Créée</th>
                <th className="px-5 py-3"></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((c) => {
                const s = statusLabel[c.status] ?? statusLabel.draft;
                return (
                  <tr key={c.id} className="border-t border-border hover:bg-surface/60">
                    <td className="px-5 py-3">
                      <Link to="/campaigns/$id" params={{ id: c.id }} className="font-medium hover:text-primary">
                        {c.name}
                      </Link>
                      <div className="line-clamp-1 text-xs text-muted-foreground">{c.objective}</div>
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex flex-wrap gap-1">
                        {c.channels.slice(0, 3).map((ch) => (
                          <span key={ch} className="rounded-full bg-surface px-2 py-0.5 text-xs">{ch}</span>
                        ))}
                        {c.channels.length > 3 && (
                          <span className="text-xs text-muted-foreground">+{c.channels.length - 3}</span>
                        )}
                      </div>
                    </td>
                    <td className="px-5 py-3">
                      <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${s.cls}`}>{s.label}</span>
                    </td>
                    <td className="px-5 py-3 text-xs text-muted-foreground">
                      {new Date(c.created_at).toLocaleDateString("fr-FR")}
                    </td>
                    <td className="px-5 py-3 text-right">
                      <Button
                        variant="ghost"
                        size="icon"
                        aria-label="Supprimer la campagne"
                        onClick={() => {
                          if (confirm(`Supprimer "${c.name}" ?`)) del.mutate(c.id);
                        }}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </DashboardShell>
  );
}
