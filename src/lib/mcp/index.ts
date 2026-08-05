import { auth, defineMcp } from "@lovable.dev/mcp-js";
import listCampaignsTool from "./tools/list-campaigns";
import getCampaignTool from "./tools/get-campaign";
import createCampaignTool from "./tools/create-campaign";
import deleteCampaignTool from "./tools/delete-campaign";
import getProfileTool from "./tools/get-profile";

// The OAuth issuer must be the direct Supabase host; the project ref is the only
// value that survives publish unchanged and Vite inlines it at build time.
const projectRef = import.meta.env['VITE_SUPABASE_PROJECT_ID'] ?? "project-ref-unset";

export default defineMcp({
  name: "campaign-flow-ai",
  title: "Campaign Flow AI",
  version: "0.1.0",
  instructions:
    "Outils CampaignFlow : lister, consulter, créer et supprimer les campagnes marketing de l'utilisateur connecté, et lire son profil. Toutes les données sont limitées au compte authentifié.",
  auth: auth.oauth.issuer({
    issuer: `https://${projectRef}.supabase.co/auth/v1`,
    acceptedAudiences: "authenticated",
  }),
  tools: [
    listCampaignsTool,
    getCampaignTool,
    createCampaignTool,
    deleteCampaignTool,
    getProfileTool,
  ],
});
