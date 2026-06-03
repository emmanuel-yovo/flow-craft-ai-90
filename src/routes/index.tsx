import { createFileRoute } from "@tanstack/react-router";
import { Landing } from "@/components/landing/Landing";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CampaignFlow — Créez des campagnes marketing avec l'IA" },
      { name: "description", content: "Générez campagnes, contenus, emails, publicités et visuels en quelques secondes grâce à l'intelligence artificielle." },
      { property: "og:title", content: "CampaignFlow — Marketing IA" },
      { property: "og:description", content: "Plateforme tout-en-un pour créer, planifier et optimiser vos campagnes marketing." },
    ],
  }),
  component: Landing,
});
