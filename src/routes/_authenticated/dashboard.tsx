import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import {
  Sparkles, BarChart3, Mail, Users, MousePointerClick, TrendingUp, Plus, ArrowRight,
} from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { listCampaigns } from "@/lib/campaigns.functions";

export const Route = createFileRoute("/_authenticated/dashboard")({
  head: () => ({ meta: [{ title: "Tableau de bord · CampaignFlow" }] }),
  component: Dashboard,
});

function Dashboard() {
  const { user } = Route.useRouteContext();
  const fetchCampaigns = useServerFn(listCampaigns);
  const { data: campaigns = [] } = useQuery({ queryKey: ["campaigns"], queryFn: () => fetchCampaigns() });

  const stats = [
    { label: "Campagnes créées", value: String(campaigns.length), icon: BarChart3, trend: "+0%" },
    { label: "Leads générés", value: "0", icon: Users, trend: "+0%" },
    { label: "Emails envoyés", value: "0", icon: Mail, trend: "+0%" },
    { label: "Taux d'ouverture", value: "—", icon: MousePointerClick, trend: "—" },
    { label: "Taux de conversion", value: "—", icon: TrendingUp, trend: "—" },
  ];


  return (
    <DashboardShell
      user={user}
      title={`Bienvenue ${user.user_metadata?.full_name?.split(" ")[0] ?? ""} 👋`}
      subtitle="Voici un aperçu de vos performances marketing."
      actions={
        <Button asChild className="bg-gradient-brand text-white hover:opacity-95">
          <Link to="/campaigns/new"><Plus className="mr-2 h-4 w-4" /> Nouvelle campagne</Link>
        </Button>
      }
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {stats.map(({ label, value, icon: Icon, trend }) => (
          <div key={label} className="rounded-2xl border border-border bg-card p-5 shadow-card">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-muted-foreground">{label}</span>
              <Icon className="h-4 w-4 text-primary" />
            </div>
            <div className="mt-2 font-display text-3xl font-bold">{value}</div>
            <div className="mt-1 text-xs text-muted-foreground">{trend} ce mois</div>
          </div>
        ))}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-dashed border-border bg-card p-10 text-center shadow-card lg:col-span-2">
          <div className="mx-auto grid h-12 w-12 place-items-center rounded-xl bg-gradient-brand text-white shadow-soft">
            <Sparkles className="h-6 w-6" />
          </div>
          <h2 className="mt-4 font-display text-xl font-semibold">Créez votre première campagne IA</h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
            Décrivez votre objectif marketing et laissez l'IA générer stratégie, contenus, emails et visuels.
          </p>
          <Button asChild className="mt-6 bg-gradient-brand text-white hover:opacity-95 shadow-soft">
            <Link to="/campaigns/new">Commencer <ArrowRight className="ml-1 h-4 w-4" /></Link>
          </Button>
        </div>

        <div className="rounded-2xl border border-border bg-card p-6 shadow-card">
          <h3 className="font-display text-base font-semibold">Raccourcis</h3>
          <div className="mt-4 space-y-2">
            <Link to="/campaigns" className="flex items-center justify-between rounded-lg border border-border p-3 text-sm hover:bg-surface">
              Mes campagnes <ArrowRight className="h-4 w-4 text-muted-foreground" />
            </Link>
            <Link to="/contacts" className="flex items-center justify-between rounded-lg border border-border p-3 text-sm hover:bg-surface">
              Importer des contacts <ArrowRight className="h-4 w-4 text-muted-foreground" />
            </Link>
            <Link to="/analytics" className="flex items-center justify-between rounded-lg border border-border p-3 text-sm hover:bg-surface">
              Voir les analyses <ArrowRight className="h-4 w-4 text-muted-foreground" />
            </Link>
            <Link to="/settings" className="flex items-center justify-between rounded-lg border border-border p-3 text-sm hover:bg-surface">
              Paramètres du compte <ArrowRight className="h-4 w-4 text-muted-foreground" />
            </Link>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
