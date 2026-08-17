import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { ArrowLeft, Loader2, Mail, Sparkles, CalendarDays, MessageSquare, Trash2, RefreshCw, Copy, Check } from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import {
  getCampaign,
  deleteCampaign,
  regenerateCampaign,
  updateCampaignStatus,
} from "@/lib/campaigns.functions";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/campaigns/$id")({
  head: () => ({ meta: [{ title: "Campagne · CampaignFlow" }] }),
  component: CampaignDetail,
});

type AIContent = {
  strategy?: string;
  email?: { subject?: string; body?: string };
  social_posts?: { channel: string; content: string }[];
  schedule?: { day: string; action: string }[];
};

type CampaignStatus = "draft" | "ready" | "active" | "paused" | "archived";

const STATUS_LABELS: Record<CampaignStatus, string> = {
  draft: "Brouillon",
  ready: "Prête",
  active: "Active",
  paused: "En pause",
  archived: "Archivée",
};

function CampaignDetail() {
  const { user } = Route.useRouteContext();
  const { id } = Route.useParams();
  const navigate = useNavigate();
  const fetchOne = useServerFn(getCampaign);
  const removeOne = useServerFn(deleteCampaign);
  const regenerateOne = useServerFn(regenerateCampaign);
  const changeStatus = useServerFn(updateCampaignStatus);
  const qc = useQueryClient();

  const { data: campaign, isLoading } = useQuery({
    queryKey: ["campaign", id],
    queryFn: () => fetchOne({ data: { id } }),
  });

  const del = useMutation({
    mutationFn: () => removeOne({ data: { id } }),
    onSuccess: () => {
      toast.success("Campagne supprimée");
      qc.invalidateQueries({ queryKey: ["campaigns"] });
      navigate({ to: "/campaigns" });
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const regen = useMutation({
    mutationFn: () => regenerateOne({ data: { id, instructions: "" } }),
    onSuccess: (res) => {
      if (res.ok) {
        toast.success("Contenu régénéré ✨");
        qc.invalidateQueries({ queryKey: ["campaign", id] });
      } else {
        toast.error(res.error ?? "Régénération impossible");
      }
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const setStatus = useMutation({
    mutationFn: (status: CampaignStatus) => changeStatus({ data: { id, status } }),
    onSuccess: () => {
      toast.success("Statut mis à jour");
      qc.invalidateQueries({ queryKey: ["campaign", id] });
      qc.invalidateQueries({ queryKey: ["campaigns"] });
    },
    onError: (e: Error) => toast.error(e.message),
  });

  if (isLoading) {
    return (
      <DashboardShell user={user} title="Campagne">
        <div className="grid place-items-center py-20 text-muted-foreground">
          <Loader2 className="h-6 w-6 animate-spin" />
        </div>
      </DashboardShell>
    );
  }

  if (!campaign) {
    return (
      <DashboardShell user={user} title="Campagne introuvable">
        <Button asChild variant="outline"><Link to="/campaigns"><ArrowLeft className="mr-2 h-4 w-4" /> Retour aux campagnes</Link></Button>
      </DashboardShell>
    );
  }

  const ai = (campaign.ai_content ?? {}) as AIContent;

  return (
    <DashboardShell
      user={user}
      title={campaign.name}
      subtitle={`Créée le ${new Date(campaign.created_at).toLocaleDateString("fr-FR")} · ${campaign.channels.join(", ")}`}
      actions={
        <>
          <Button asChild variant="outline">
            <Link to="/campaigns"><ArrowLeft className="mr-2 h-4 w-4" /> Retour</Link>
          </Button>
          <Button
            variant="outline"
            onClick={() => { if (confirm("Supprimer cette campagne ?")) del.mutate(); }}
          >
            <Trash2 className="mr-2 h-4 w-4" /> Supprimer
          </Button>
        </>
      }
    >
      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="space-y-6">
          {ai.strategy && (
            <Section icon={<Sparkles className="h-4 w-4" />} title="Stratégie">
              <p className="whitespace-pre-wrap text-sm leading-relaxed text-foreground">{ai.strategy}</p>
            </Section>
          )}

          {ai.email?.subject && (
            <Section icon={<Mail className="h-4 w-4" />} title="Email">
              <div className="rounded-lg border border-border bg-surface p-4">
                <div className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Objet</div>
                <div className="mt-1 font-medium">{ai.email.subject}</div>
              </div>
              <pre className="mt-3 whitespace-pre-wrap rounded-lg border border-border bg-background p-4 font-sans text-sm leading-relaxed">
{ai.email.body}
              </pre>
            </Section>
          )}

          {ai.social_posts && ai.social_posts.length > 0 && (
            <Section icon={<MessageSquare className="h-4 w-4" />} title="Posts par canal">
              <div className="grid gap-3 sm:grid-cols-2">
                {ai.social_posts.map((p, i) => (
                  <div key={i} className="rounded-lg border border-border bg-background p-4">
                    <div className="mb-2 inline-flex rounded-full bg-gradient-brand px-2 py-0.5 text-xs font-medium text-white">
                      {p.channel}
                    </div>
                    <p className="whitespace-pre-wrap text-sm">{p.content}</p>
                  </div>
                ))}
              </div>
            </Section>
          )}

          {!ai.strategy && (
            <Section icon={<Sparkles className="h-4 w-4" />} title="Contenu IA">
              <p className="text-sm text-muted-foreground">
                La génération IA n'a pas pu être effectuée. La campagne est enregistrée en brouillon.
              </p>
            </Section>
          )}
        </div>

        <aside className="space-y-6">
          <Section icon={<Sparkles className="h-4 w-4" />} title="Brief">
            <div className="space-y-3 text-sm">
              <div>
                <div className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Objectif</div>
                <div className="mt-1 whitespace-pre-wrap">{campaign.objective}</div>
              </div>
              {campaign.audience && (
                <div>
                  <div className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Audience</div>
                  <div className="mt-1">{campaign.audience}</div>
                </div>
              )}
              <div>
                <div className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Canaux</div>
                <div className="mt-1 flex flex-wrap gap-1">
                  {campaign.channels.map((c: string) => (
                    <span key={c} className="rounded-full bg-surface px-2 py-0.5 text-xs">{c}</span>
                  ))}
                </div>
              </div>
            </div>
          </Section>

          {ai.schedule && ai.schedule.length > 0 && (
            <Section icon={<CalendarDays className="h-4 w-4" />} title="Calendrier (7 jours)">
              <ol className="space-y-2 text-sm">
                {ai.schedule.map((s, i) => (
                  <li key={i} className="rounded-lg border border-border bg-background p-3">
                    <div className="text-xs font-semibold text-primary">{s.day}</div>
                    <div className="mt-0.5">{s.action}</div>
                  </li>
                ))}
              </ol>
            </Section>
          )}
        </aside>
      </div>
    </DashboardShell>
  );
}

function Section({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-2xl border border-border bg-card p-6 shadow-card">
      <div className="mb-4 flex items-center gap-2">
        <div className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-brand text-white">{icon}</div>
        <h2 className="font-display text-base font-semibold">{title}</h2>
      </div>
      {children}
    </section>
  );
}
