import { createFileRoute } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { Upload, UserPlus, Users } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/contacts")({
  head: () => ({ meta: [{ title: "Contacts · CampaignFlow" }] }),
  component: ContactsPage,
});

function ContactsPage() {
  const { user } = Route.useRouteContext();
  return (
    <DashboardShell
      user={user}
      title="Contacts"
      subtitle="Gérez vos audiences et vos listes de diffusion."
      actions={
        <>
          <Button variant="outline" onClick={() => toast.info("Import CSV bientôt disponible")}>
            <Upload className="mr-2 h-4 w-4" /> Importer CSV
          </Button>
          <Button className="bg-gradient-brand text-white hover:opacity-95" onClick={() => toast.info("Ajout bientôt disponible")}>
            <UserPlus className="mr-2 h-4 w-4" /> Ajouter
          </Button>
        </>
      }
    >
      <div className="rounded-2xl border border-dashed border-border bg-card p-16 text-center shadow-card">
        <div className="mx-auto grid h-12 w-12 place-items-center rounded-xl bg-gradient-brand text-white shadow-soft">
          <Users className="h-6 w-6" />
        </div>
        <h2 className="mt-4 font-display text-xl font-semibold">Aucun contact</h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
          Importez votre base ou ajoutez vos premiers contacts pour démarrer vos campagnes.
        </p>
      </div>
    </DashboardShell>
  );
}
