import {
  BarChart3,
  Check,
  ChevronRight,
  ShoppingBag,
  Sparkles,
  Truck,
} from "lucide-react";
import {
  deliveryBenefits,
  faqs,
  features,
  mobileEvents,
  mobileHighlights,
  operations,
  partners,
  steps,
  templates,
  trustCards,
} from "@/constants/marketing";
import { DashboardPreview } from "./dashboard-preview";
import { SectionHeading } from "./section-heading";

export function HeroSection({ counter }: { counter: number }) {
  return (
    <section className="overflow-hidden bg-gradient-to-b from-primary-light via-white to-white pb-12 pt-28 text-dark lg:min-h-[calc(100vh-88px)] lg:pb-12">
      <div className="container-page grid items-center gap-8 rounded-[28px] border border-primary-border bg-white/80 p-8 shadow-xl shadow-primary/10 lg:grid-cols-[1.02fr_0.98fr] lg:p-12">
        <div className="reveal">
          <p className="badge gap-2">
            <Sparkles className="h-4 w-4" /> Plateforme e-commerce tout-en-un
          </p>
          <h1 className="mt-5 max-w-3xl font-display text-4xl font-extrabold leading-[1.12] sm:text-5xl lg:text-[52px]">
            La solution e-commerce tout-en-un pour{" "}
            <span className="relative inline-block after:absolute after:bottom-1 after:left-0 after:-z-10 after:h-2 after:w-full after:bg-primary">
              créer, gérer et développer
            </span>{" "}
            ton activité.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-ink-600 sm:text-lg">
            Crée et lance ta boutique en ligne en moins de 20 minutes. Shoppa centralise tes commandes, ton stock, tes paiements et tes livraisons dans un dashboard simple à piloter.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a className="button button-primary min-h-14 px-6" href="/register">
              Créer une nouvelle boutique <ChevronRight className="ml-2 h-4 w-4" />
            </a>
            <a className="button button-secondary min-h-14 px-6" href="/login">
              Gérer ma boutique <ShoppingBag className="ml-2 h-4 w-4" />
            </a>
          </div>
          <p className="mt-4 flex flex-col gap-2 font-bold text-ink-600 sm:flex-row sm:items-center">
            <span className="text-primary">★★★★★</span>
            <span data-counter>+{counter} boutiques lancées en Tunisie</span>
          </p>
        </div>

        <DashboardPreview />
      </div>
    </section>
  );
}

export function Partners() {
  const loopedPartners = [...partners, ...partners];

  return (
    <section className="overflow-hidden border-y border-primary-border bg-white text-dark">
      <div className="container-page grid min-h-24 items-center gap-4 py-5 md:grid-cols-[auto_1fr] md:gap-8">
        <p className="font-black text-ink-600">Ils nous font confiance</p>
        <div className="flex w-max gap-10 font-display text-xl font-extrabold text-ink-400 [animation:marquee_22s_linear_infinite]">
          {loopedPartners.map((name, index) => (
            <span key={`${name}-${index}`}>{name}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TrustStrip() {
  return (
    <section className="bg-white py-10">
      <div className="container-page grid gap-5 lg:grid-cols-3">
        {trustCards.map(({ icon: Icon, title, text }) => (
          <article key={title} className="reveal rounded-xl border border-black/10 bg-ink-100 p-6">
            <Icon className="h-7 w-7 text-primary-hover" />
            <h2 className="mt-4 font-display text-xl">{title}</h2>
            <p className="mt-2 leading-7 text-ink-600">{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function ClientChoice() {
  return (
    <section className="bg-ink-100 py-20 md:py-24">
      <div className="container-page grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="reveal">
          <p className="badge">Commencer ou continuer</p>
          <h2 className="mt-4 font-display text-4xl font-extrabold leading-tight md:text-5xl">
            Tu veux lancer ton commerce ou gérer une boutique existante ?
          </h2>
          <p className="mt-5 text-lg leading-8 text-ink-600">
            Shoppa sépare clairement les deux parcours: création rapide pour les nouveaux marchands, gestion directe pour les clients déjà actifs.
          </p>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          <article className="reveal rounded-xl border border-primary-border bg-primary-light p-7 text-dark shadow-xl shadow-primary/10">
            <ShoppingBag className="h-9 w-9 text-primary" />
            <h3 className="mt-5 font-display text-2xl">Nouveau client ?</h3>
            <p className="mt-3 leading-7 text-ink-600">Commence ton business maintenant et publie ta première boutique.</p>
            <a className="button button-primary mt-6" href="/register">
              Créer ma boutique
            </a>
          </article>
          <article className="reveal rounded-xl border border-black/10 bg-white p-7 shadow-xl shadow-black/5">
            <BarChart3 className="h-9 w-9 text-primary-hover" />
            <h3 className="mt-5 font-display text-2xl">Déjà client ?</h3>
            <p className="mt-3 leading-7 text-ink-600">Continue à gérer tes commandes, produits, ventes et livraisons.</p>
            <a className="button button-secondary mt-6" href="/login">
              Ouvrir dashboard
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}

export function Operations() {
  return (
    <section className="bg-white py-20 text-dark md:py-24">
      <div className="container-page grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="reveal">
          <p className="badge">Haute fiabilité</p>
          <h2 className="mt-4 font-display text-4xl font-extrabold leading-tight md:text-5xl">
            Un seul espace pour piloter toute ton activité e-commerce.
          </h2>
          <p className="mt-5 text-lg leading-8 text-ink-600">
            Produits, commandes, clients, livraison, paiement et statistiques restent synchronisés pour réduire le travail manuel.
          </p>
          <a className="button button-primary mt-8" href="#features">
            Voir les fonctionnalités
          </a>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {operations.map((item) => (
            <article key={item} className="reveal flex gap-3 rounded-xl border border-primary-border bg-primary-light p-5">
              <Check className="mt-1 h-5 w-5 shrink-0 text-primary" />
              <p className="font-bold leading-7 text-ink-800">{item}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Features() {
  return (
    <section className="bg-ink-100 py-20 text-dark md:py-24" id="features">
      <div className="container-page">
        <SectionHeading eyebrow="Fonctionnalités" title="Tout ce qu'il faut pour vendre en Tunisie" />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, text }) => (
            <article
              key={title}
              className="reveal min-h-52 rounded-xl border border-black/10 bg-white p-7 shadow-xl shadow-black/5 transition hover:-translate-y-1 hover:border-primary"
            >
              <Icon className="h-8 w-8 text-primary" />
              <h3 className="mt-5 font-display text-2xl">{title}</h3>
              <p className="mt-3 leading-7 text-ink-600">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function MobileApp() {
  return (
    <section className="bg-white py-20 md:py-24">
      <div className="container-page grid items-center gap-12 lg:grid-cols-[1fr_0.9fr]">
        <div className="reveal rounded-[2rem] bg-dark p-5 shadow-glow">
          <div className="mx-auto max-w-[320px] rounded-[2rem] border border-white/15 bg-white p-4">
            <div className="rounded-[1.5rem] bg-ink-100 p-5">
              <div className="flex items-center justify-between">
                <b className="font-display">Shoppa</b>
                <span className="rounded-full bg-primary px-3 py-1 text-xs font-black text-white">Live</span>
              </div>
              <div className="mt-6 rounded-xl bg-dark p-5 text-white">
                <small className="text-white/60">Aujourd&apos;hui</small>
                <strong className="mt-2 block text-3xl">27 commandes</strong>
              </div>
              <div className="mt-4 grid gap-3">
                {mobileEvents.map((item) => (
                  <div key={item} className="rounded-xl bg-white p-4 text-sm font-bold shadow-sm">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="reveal">
          <p className="badge">Mobile app</p>
          <h2 className="mt-4 font-display text-4xl font-extrabold leading-tight md:text-5xl">
            La gestion de ta boutique reste entre tes mains.
          </h2>
          <p className="mt-5 text-lg leading-8 text-ink-600">
            Reçois des alertes instantanées, suis tes commandes et garde une vision claire de ton activité même en déplacement.
          </p>
          <div className="mt-7 grid gap-3">
            {mobileHighlights.map((item) => (
              <p key={item} className="flex gap-3 font-bold text-ink-800">
                <Check className="h-5 w-5 text-primary-hover" /> {item}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function RevenueProof() {
  return (
    <section className="bg-primary py-16 text-white">
      <div className="container-page grid items-center gap-8 lg:grid-cols-[1fr_auto]">
        <div className="reveal">
          <p className="font-black uppercase tracking-wide">Le sais-tu ?</p>
          <h2 className="mt-3 font-display text-4xl font-extrabold md:text-5xl">
            Shoppa est construit pour aider les marchands à transformer leurs idées en ventes réelles.
          </h2>
        </div>
        <a className="button button-dark reveal min-h-14 px-6" href="/register">
          Lancer maintenant
        </a>
      </div>
    </section>
  );
}

export function Templates() {
  return (
    <section className="bg-white py-20 md:py-24" id="templates">
      <div className="container-page">
        <SectionHeading eyebrow="Templates" title="Des boutiques qui impressionnent" />
        <div className="grid gap-6 lg:grid-cols-3">
          {templates.map((name, index) => (
            <article key={name} className="group reveal overflow-hidden rounded-xl border border-black/10 bg-white shadow-xl shadow-black/5">
              <div
                className={`h-64 transition duration-300 group-hover:scale-[1.03] ${
                  index === 0
                    ? "bg-[linear-gradient(90deg,rgba(255,255,255,.84)_0_28%,transparent_28%),linear-gradient(180deg,#0A0A0A_0_28%,#FF2D78_28%_44%,#F5F5F5_44%)]"
                    : index === 1
                      ? "bg-[linear-gradient(180deg,#FF2D78_0_18%,#fff_18%_42%,#F5F5F5_42%)]"
                      : "bg-[radial-gradient(circle_at_76%_28%,#FF2D78_0_18%,transparent_19%),linear-gradient(135deg,#0A0A0A_0_48%,#F5F5F5_48%)]"
                }`}
              />
              <div className="flex items-center justify-between gap-4 p-5">
                <h3 className="font-display text-2xl">{name}</h3>
                <button className="button button-primary" type="button">
                  Utiliser
                </button>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-9 flex justify-center">
          <a className="button button-secondary" href="/templates">
            Voir tous les templates
          </a>
        </div>
      </div>
    </section>
  );
}

export function Steps() {
  return (
    <section className="bg-white py-20 md:py-24">
      <div className="container-page">
        <SectionHeading eyebrow="Comment ça marche" title="Commence ton succès en quatre étapes simples" />
        <div className="grid gap-6 lg:grid-cols-4">
          {steps.map(([number, title, text]) => (
            <article key={number} className="reveal min-h-64 rounded-xl border border-black/10 bg-ink-100 p-7">
              <strong className="font-display text-6xl leading-none text-primary-hover">{number}</strong>
              <h3 className="mt-6 font-display text-2xl">{title}</h3>
              <p className="mt-3 leading-7 text-ink-600">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Delivery() {
  return (
    <section className="bg-white py-20 text-dark md:py-24">
      <div className="container-page grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="reveal">
          <p className="badge">Livraison intégrée</p>
          <h2 className="mt-4 font-display text-4xl font-extrabold leading-tight md:text-5xl">
            Gère expédition et livraison sans changer d’outil.
          </h2>
          <p className="mt-5 text-lg leading-8 text-ink-600">
            Suis tes commandes, change les statuts et connecte tes transporteurs depuis une seule interface.
          </p>
          <a className="button button-primary mt-8" href="/register">
            Commencer maintenant
          </a>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {deliveryBenefits.map((item) => (
            <article key={item} className="reveal rounded-xl border border-black/10 bg-ink-100 p-6">
              <Truck className="h-8 w-8 text-primary" />
              <h3 className="mt-5 font-display text-xl">{item}</h3>
              <p className="mt-3 leading-7 text-ink-600">
                Une expérience simplifiée pour traiter plus vite les commandes et rassurer tes clients.
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section className="bg-white py-20 md:py-24" id="pricing">
      <div className="container-page">
        <SectionHeading eyebrow="FAQ" title="Les questions qu'un marchand pose avant de se lancer" />
        <div className="grid gap-4">
          {faqs.map((item) => (
            <article key={item.question} className="reveal rounded-xl border border-black/10 bg-ink-100 p-6">
              <h3 className="font-display text-xl">{item.question}</h3>
              <p className="mt-3 leading-7 text-ink-600">{item.answer}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section className="bg-primary py-20 text-center text-white">
      <div className="container-page reveal">
        <h2 className="font-display text-4xl font-extrabold md:text-6xl">Ne paie pas tant que tu n&apos;as pas validé ton marché.</h2>
        <p className="mt-4 text-lg font-bold">Crée ta boutique, reçois tes premières commandes et grandis avec des outils simples.</p>
        <a className="button button-dark mt-8 min-h-14 px-6" href="/register">
          Créer ma boutique gratuitement
        </a>
        <small className="mt-4 block font-extrabold">Aucune carte requise</small>
      </div>
    </section>
  );
}
