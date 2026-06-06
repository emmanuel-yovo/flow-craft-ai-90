import { createFileRoute } from "@tanstack/react-router";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { BarChart3 } from "lucide-react";

export const Route = createFileRoute("/_authenticated/analytics")({
  head: () => ({ meta: [{ title: "Analytics · CampaignFlow" }] }),
  component: AnalyticsPage,
});

function AnalyticsPage() {
  const { user } = Route.useRouteContext();
  const kpis = [
    { label: "Impressions", value: "0" },
    { label: "Clics", value: "0" },
    { label: "Conversions", value: "0" },
    { label: "ROI", value: "—" },
  ];
  return (
    <DashboardShell user={user} title="Analytics" subtitle="Mesurez les performances de vos campagnes en temps réel.">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((k) => (
          <div key={k.label} className="rounded-2xl border border-border bg-card p-5 shadow-card">
            <div className="text-xs font-medium text-muted-foreground">{k.label}</div>
            <div className="mt-2 font-display text-3xl font-bold">{k.value}</div>
          </div>
        ))}
      </div>
      <div className="mt-8 rounded-2xl border border-dashed border-border bg-card p-16 text-center shadow-card">
        <div className="mx-auto grid h-12 w-12 place-items-center rounded-xl bg-gradient-brand text-white shadow-soft">
          <BarChart3 className="h-6 w-6" />
        </div>
        <h2 className="mt-4 font-display text-xl font-semibold">Pas encore de données</h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
          Lancez une campagne pour commencer à collecter des statistiques.
        </p>
      </div>
    </DashboardShell>
  );
}
