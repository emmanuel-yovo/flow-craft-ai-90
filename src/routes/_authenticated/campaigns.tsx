import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { Plus, Megaphone, Search } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/_authenticated/campaigns")({
  head: () => ({ meta: [{ title: "Campagnes · CampaignFlow" }] }),
  component: CampaignsPage,
});

function CampaignsPage() {
  const { user } = Route.useRouteContext();
  const [query, setQuery] = useState("");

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
        <div className="relative flex-1 max-w-md">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Rechercher une campagne…"
            className="pl-9"
          />
        </div>
      </div>

      <div className="rounded-2xl border border-dashed border-border bg-card p-16 text-center shadow-card">
        <div className="mx-auto grid h-12 w-12 place-items-center rounded-xl bg-gradient-brand text-white shadow-soft">
          <Megaphone className="h-6 w-6" />
        </div>
        <h2 className="mt-4 font-display text-xl font-semibold">Aucune campagne pour le moment</h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
          Lancez votre première campagne en quelques minutes grâce à l'assistant IA.
        </p>
        <Button asChild className="mt-6 bg-gradient-brand text-white hover:opacity-95">
          <Link to="/campaigns/new"><Plus className="mr-2 h-4 w-4" /> Créer une campagne</Link>
        </Button>
      </div>
    </DashboardShell>
  );
}
