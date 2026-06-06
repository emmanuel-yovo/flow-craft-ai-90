import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

export const Route = createFileRoute("/_authenticated/settings")({
  head: () => ({ meta: [{ title: "Paramètres · CampaignFlow" }] }),
  component: SettingsPage,
});

function SettingsPage() {
  const { user } = Route.useRouteContext();
  const [fullName, setFullName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    (async () => {
      setLoading(true);
      const { data } = await supabase
        .from("profiles")
        .select("full_name, company_name")
        .eq("user_id", user.id)
        .maybeSingle();
      if (data) {
        setFullName(data.full_name ?? "");
        setCompanyName(data.company_name ?? "");
      }
      setLoading(false);
    })();
  }, [user.id]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const { error } = await supabase
      .from("profiles")
      .update({ full_name: fullName, company_name: companyName })
      .eq("user_id", user.id);
    setSaving(false);
    if (error) toast.error(error.message);
    else toast.success("Profil mis à jour");
  };

  return (
    <DashboardShell user={user} title="Paramètres" subtitle="Gérez votre profil et votre entreprise.">
      <form onSubmit={handleSave} className="mx-auto max-w-2xl space-y-6">
        <div className="rounded-2xl border border-border bg-card p-6 shadow-card">
          <h2 className="font-display text-lg font-semibold">Profil</h2>
          <p className="mt-1 text-sm text-muted-foreground">Ces informations apparaissent dans votre compte.</p>
          <div className="mt-6 space-y-4">
            <div>
              <Label>Email</Label>
              <Input value={user.email ?? ""} disabled />
            </div>
            <div>
              <Label htmlFor="fn">Nom complet</Label>
              <Input id="fn" value={fullName} onChange={(e) => setFullName(e.target.value)} disabled={loading} />
            </div>
            <div>
              <Label htmlFor="cn">Entreprise</Label>
              <Input id="cn" value={companyName} onChange={(e) => setCompanyName(e.target.value)} disabled={loading} />
            </div>
          </div>
          <div className="mt-6 flex justify-end">
            <Button type="submit" disabled={saving || loading} className="bg-gradient-brand text-white hover:opacity-95">
              {saving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />} Enregistrer
            </Button>
          </div>
        </div>
      </form>
    </DashboardShell>
  );
}
