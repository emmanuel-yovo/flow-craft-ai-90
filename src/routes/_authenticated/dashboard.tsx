import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Sparkles, LogOut, BarChart3, Mail, Users, MousePointerClick, TrendingUp } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/dashboard")({
  head: () => ({ meta: [{ title: "Dashboard · CampaignFlow" }] }),
  component: Dashboard,
});

function Dashboard() {
  const { user } = Route.useRouteContext();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    toast.success("Déconnecté");
    navigate({ to: "/" });
  };

  const stats = [
    { label: "Campagnes créées", value: "0", icon: BarChart3 },
    { label: "Leads générés", value: "0", icon: Users },
    { label: "Emails envoyés", value: "0", icon: Mail },
    { label: "Taux d'ouverture", value: "—", icon: MousePointerClick },
    { label: "Taux de conversion", value: "—", icon: TrendingUp },
  ];

  return (
    <div className="min-h-screen bg-surface">
      <header className="border-b border-border bg-background">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <Link to="/" className="flex items-center gap-2">
            <div className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-brand shadow-glow">
              <Sparkles className="h-4 w-4 text-white" />
            </div>
            <span className="font-display text-lg font-bold">CampaignFlow</span>
          </Link>
          <div className="flex items-center gap-3">
            <span className="hidden text-sm text-muted-foreground md:inline">{user.email}</span>
            <Button variant="outline" size="sm" onClick={handleLogout}>
              <LogOut className="mr-2 h-4 w-4" /> Déconnexion
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-10">
        <h1 className="font-display text-3xl font-bold">Bienvenue 👋</h1>
        <p className="mt-2 text-muted-foreground">Voici votre tableau de bord marketing.</p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {stats.map(({ label, value, icon: Icon }) => (
            <div key={label} className="rounded-2xl border border-border bg-card p-5 shadow-card">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-muted-foreground">{label}</span>
                <Icon className="h-4 w-4 text-primary" />
              </div>
              <div className="mt-2 font-display text-3xl font-bold">{value}</div>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-2xl border border-dashed border-border bg-card p-10 text-center shadow-card">
          <div className="mx-auto grid h-12 w-12 place-items-center rounded-xl bg-gradient-brand text-white shadow-soft">
            <Sparkles className="h-6 w-6" />
          </div>
          <h2 className="mt-4 font-display text-xl font-semibold">Créez votre première campagne IA</h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
            Décrivez votre objectif marketing et laissez l'IA générer stratégie, contenus, emails et visuels.
          </p>
          <Button className="mt-6 bg-gradient-brand text-white hover:opacity-95 shadow-soft" disabled>
            Bientôt disponible
          </Button>
        </div>
      </main>
    </div>
  );
}
