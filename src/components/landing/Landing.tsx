import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import {
  Sparkles, Wand2, CalendarDays, Mail, MessageSquare, BarChart3,
  Lightbulb, ImageIcon, ArrowRight, Check, Star, Menu,
} from "lucide-react";
import dashboardHero from "@/assets/dashboard-hero.jpg";

const features = [
  { icon: Wand2, title: "Génération de campagnes IA", desc: "Décrivez votre objectif, l'IA produit une stratégie complète." },
  { icon: Sparkles, title: "Génération de contenus", desc: "Articles, posts, pubs et emails en quelques secondes." },
  { icon: CalendarDays, title: "Calendrier marketing", desc: "Planifiez vos publications sur 30 jours en un clic." },
  { icon: Mail, title: "Email marketing", desc: "Objets, corps de mail et relances optimisés." },
  { icon: MessageSquare, title: "WhatsApp marketing", desc: "Messages prêts à envoyer à vos contacts." },
  { icon: BarChart3, title: "Analyse des performances", desc: "Suivez ouvertures, clics et conversions." },
  { icon: Lightbulb, title: "Suggestions IA", desc: "Des recommandations pour booster vos résultats." },
  { icon: ImageIcon, title: "Images publicitaires", desc: "Affiches, bannières et visuels réseaux sociaux." },
];

const steps = [
  { n: "01", title: "Décrivez votre entreprise", desc: "Quelques mots suffisent — l'IA comprend votre contexte et vos objectifs." },
  { n: "02", title: "L'IA crée votre campagne", desc: "Stratégie, contenus, emails, visuels et calendrier — tout est généré." },
  { n: "03", title: "Publiez et mesurez", desc: "Lancez vos campagnes et suivez les performances en temps réel." },
];

const testimonials = [
  { name: "Aïcha Diallo", role: "Fondatrice, Lomé Beauty", quote: "J'ai créé ma première campagne en 5 minutes. Mes ventes ont doublé en un mois." },
  { name: "Marc Dupont", role: "CMO, NovaTech", quote: "CampaignFlow remplace 3 outils dans notre stack. L'IA est bluffante." },
  { name: "Sophie Lemaire", role: "Consultante marketing", quote: "Le générateur de contenus me fait gagner 10h par semaine. Indispensable." },
];

const plans = [
  { name: "Starter", price: "0", desc: "Pour démarrer", features: ["10 campagnes/mois", "Générateur de contenus", "1 utilisateur", "Support email"] },
  { name: "Pro", price: "29", popular: true, desc: "Pour les pros", features: ["100 campagnes/mois", "Tous les générateurs IA", "Calendrier marketing", "5 utilisateurs", "Support prioritaire"] },
  { name: "Business", price: "99", desc: "Pour les équipes", features: ["Campagnes illimitées", "API & intégrations", "Utilisateurs illimités", "Manager dédié", "SLA 99,9%"] },
];

export function Landing() {
  return (
    <div className="min-h-screen bg-background">
      <Nav />
      <Hero />
      <Logos />
      <Features />
      <HowItWorks />
      <Testimonials />
      <Pricing />
      <CTA />
      <Footer />
    </div>
  );
}

function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link to="/" className="flex items-center gap-2">
          <div className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-brand shadow-glow">
            <Sparkles className="h-4 w-4 text-white" />
          </div>
          <span className="font-display text-lg font-bold">CampaignFlow</span>
        </Link>
        <nav className="hidden items-center gap-8 text-sm font-medium text-muted-foreground md:flex">
          <a href="#features" className="hover:text-foreground">Fonctionnalités</a>
          <a href="#how" className="hover:text-foreground">Comment ça marche</a>
          <a href="#pricing" className="hover:text-foreground">Tarifs</a>
          <a href="#testimonials" className="hover:text-foreground">Témoignages</a>
        </nav>
        <div className="flex items-center gap-2">
          <Button variant="ghost" className="hidden md:inline-flex" asChild>
            <Link to="/auth">Se connecter</Link>
          </Button>
          <Button className="bg-gradient-brand text-white hover:opacity-95 shadow-soft" asChild>
            <Link to="/auth">Commencer</Link>
          </Button>
          <Button variant="ghost" size="icon" className="md:hidden" asChild>
            <Link to="/auth"><Menu className="h-5 w-5" /></Link>
          </Button>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{ background: "var(--gradient-radial)" }}
      />
      <div className="mx-auto max-w-7xl px-6 pt-20 pb-16 md:pt-28 md:pb-24">
        <div className="mx-auto max-w-3xl text-center animate-fade-up">
          <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-muted-foreground">
            <span className="grid h-4 w-4 place-items-center rounded-full bg-gradient-brand text-white">
              <Sparkles className="h-2.5 w-2.5" />
            </span>
            Propulsé par l'intelligence artificielle
          </div>
          <h1 className="mt-6 font-display text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl">
            Transformez vos idées en{" "}
            <span className="text-gradient-brand">campagnes marketing</span>{" "}
            performantes grâce à l'IA
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            Générez des campagnes, contenus, emails et publicités en quelques secondes.
            Tout ce dont votre marque a besoin, dans une seule plateforme.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button size="lg" className="bg-gradient-brand text-white hover:opacity-95 shadow-glow" asChild>
              <Link to="/auth">Commencer gratuitement <ArrowRight className="ml-1 h-4 w-4" /></Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="#how">Voir une démonstration</a>
            </Button>
          </div>
          <p className="mt-4 text-xs text-muted-foreground">Sans carte bancaire · Annulation à tout moment</p>
        </div>

        <div className="relative mx-auto mt-16 max-w-6xl animate-fade-up" style={{ animationDelay: "0.2s" }}>
          <div className="absolute inset-x-10 -bottom-6 h-40 rounded-full bg-gradient-brand opacity-30 blur-3xl" />
          <div className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-card">
            <img
              src={dashboardHero}
              alt="Tableau de bord CampaignFlow"
              width={1600}
              height={1100}
              className="w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function Logos() {
  const names = ["NovaTech", "Lomé Beauty", "Atelier Pro", "Studio Vert", "Maison Bleue", "Kairo"];
  return (
    <section className="border-y border-border/60 bg-surface/60 py-10">
      <div className="mx-auto max-w-7xl px-6">
        <p className="text-center text-xs font-medium uppercase tracking-wider text-muted-foreground">
          Plus de 2 500 marques font confiance à CampaignFlow
        </p>
        <div className="mt-6 grid grid-cols-3 gap-6 opacity-70 md:grid-cols-6">
          {names.map((n) => (
            <div key={n} className="text-center font-display text-lg font-semibold text-muted-foreground">{n}</div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Features() {
  return (
    <section id="features" className="mx-auto max-w-7xl px-6 py-24">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="font-display text-3xl font-bold md:text-4xl">
          Tout votre marketing, <span className="text-gradient-brand">propulsé par l'IA</span>
        </h2>
        <p className="mt-4 text-muted-foreground">
          Une suite complète pour générer, planifier, publier et analyser vos campagnes.
        </p>
      </div>
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {features.map(({ icon: Icon, title, desc }) => (
          <div
            key={title}
            className="group relative rounded-2xl border border-border bg-card p-6 shadow-card transition hover:-translate-y-1 hover:shadow-glow"
          >
            <div className="mb-4 grid h-10 w-10 place-items-center rounded-xl bg-gradient-brand text-white shadow-soft">
              <Icon className="h-5 w-5" />
            </div>
            <h3 className="font-display text-base font-semibold">{title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section id="how" className="bg-surface py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold md:text-4xl">Comment ça marche</h2>
          <p className="mt-4 text-muted-foreground">Trois étapes pour lancer votre prochaine campagne.</p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {steps.map((s) => (
            <div key={s.n} className="relative rounded-2xl border border-border bg-card p-8 shadow-card">
              <div className="font-display text-5xl font-bold text-gradient-brand">{s.n}</div>
              <h3 className="mt-4 font-display text-xl font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section id="testimonials" className="mx-auto max-w-7xl px-6 py-24">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="font-display text-3xl font-bold md:text-4xl">Adopté par des marketeurs ambitieux</h2>
      </div>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {testimonials.map((t) => (
          <figure key={t.name} className="rounded-2xl border border-border bg-card p-6 shadow-card">
            <div className="flex gap-1 text-primary">
              {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
            </div>
            <blockquote className="mt-4 text-sm leading-relaxed text-foreground">"{t.quote}"</blockquote>
            <figcaption className="mt-6 flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-full bg-gradient-brand text-sm font-semibold text-white">
                {t.name.split(" ").map((p) => p[0]).join("")}
              </div>
              <div>
                <div className="text-sm font-semibold">{t.name}</div>
                <div className="text-xs text-muted-foreground">{t.role}</div>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section id="pricing" className="bg-surface py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold md:text-4xl">Tarifs simples et transparents</h2>
          <p className="mt-4 text-muted-foreground">Commencez gratuitement. Évoluez quand vous êtes prêt.</p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {plans.map((p) => (
            <div
              key={p.name}
              className={`relative rounded-2xl border bg-card p-8 shadow-card ${
                p.popular ? "border-transparent ring-2 ring-primary" : "border-border"
              }`}
            >
              {p.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-brand px-3 py-1 text-xs font-semibold text-white shadow-soft">
                  Populaire
                </div>
              )}
              <h3 className="font-display text-lg font-semibold">{p.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{p.desc}</p>
              <div className="mt-6 flex items-baseline gap-1">
                <span className="font-display text-4xl font-bold">{p.price}€</span>
                <span className="text-sm text-muted-foreground">/mois</span>
              </div>
              <Button
                asChild
                className={`mt-6 w-full ${p.popular ? "bg-gradient-brand text-white hover:opacity-95" : ""}`}
                variant={p.popular ? "default" : "outline"}
              >
                <Link to="/auth">Choisir {p.name}</Link>
              </Button>
              <ul className="mt-6 space-y-3 text-sm">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 text-primary" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-brand p-12 text-center text-white shadow-glow md:p-16">
        <div className="absolute inset-0 opacity-30" style={{ background: "radial-gradient(60% 50% at 50% 0%, white, transparent 70%)" }} />
        <div className="relative">
          <h2 className="font-display text-3xl font-bold md:text-4xl">
            Prêt à lancer votre prochaine campagne ?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-white/85">
            Rejoignez les milliers de marques qui créent leurs campagnes en minutes avec CampaignFlow.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button size="lg" className="bg-white text-primary hover:bg-white/90" asChild>
              <Link to="/auth">Commencer gratuitement <ArrowRight className="ml-1 h-4 w-4" /></Link>
            </Button>
            <Button size="lg" variant="outline" className="border-white/40 bg-transparent text-white hover:bg-white/10" asChild>
              <a href="mailto:hello@campaignflow.app">Parler à un expert</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 md:grid-cols-4">
        <div>
          <Link to="/" className="flex items-center gap-2">
            <div className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-brand">
              <Sparkles className="h-4 w-4 text-white" />
            </div>
            <span className="font-display text-lg font-bold">CampaignFlow</span>
          </Link>
          <p className="mt-4 max-w-xs text-sm text-muted-foreground">
            La plateforme marketing IA tout-en-un pour les marques modernes.
          </p>
        </div>
        {[
          { title: "Produit", links: ["Fonctionnalités", "Tarifs", "Roadmap", "Démo"] },
          { title: "Entreprise", links: ["À propos", "Contact", "Blog", "Carrières"] },
          { title: "Légal", links: ["Politique de confidentialité", "Conditions d'utilisation", "Cookies"] },
        ].map((col) => (
          <div key={col.title}>
            <h4 className="font-display text-sm font-semibold">{col.title}</h4>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              {col.links.map((l) => (
                <li key={l}><a href="#" className="hover:text-foreground">{l}</a></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-border py-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} CampaignFlow. Tous droits réservés.
      </div>
    </footer>
  );
}
