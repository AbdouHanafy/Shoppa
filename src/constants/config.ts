export const APP_CONFIG = {
  name: "Shoppa",
  tagline: "Ta boutique en ligne, plus vite que jamais.",
  url: process.env.NEXT_PUBLIC_APP_URL ?? "https://shoppa.tn",
  shopDomain: process.env.NEXT_PUBLIC_SHOP_DOMAIN ?? "shoppa.tn",
  supportEmail: "support@shoppa.tn",
  contactEmail: "contact@shoppa.tn",
  contactPhone: "+216 XX XXX XXX",
  logo: "/images/logos/shoppa-logo-transparent.png",
  socialImage: "/og-image.png",
  social: {
    facebook: "https://facebook.com/shoppatn",
    instagram: "https://instagram.com/shoppatn",
    tiktok: "https://tiktok.com/@shoppatn",
  },
} as const;

export const NAV_ITEMS = [
  { label: "Fonctionnalités", href: "#features" },
  { label: "Tarifs", href: "#pricing" },
  { label: "Templates", href: "#templates" },
  { label: "Blog", href: "#blog" },
] as const;

export const FOOTER_GROUPS = [
  {
    title: "Produit",
    links: ["Fonctionnalités", "Tarifs", "Templates", "Nouveautés"],
  },
  {
    title: "Ressources",
    links: ["Blog", "Documentation", "Support", "Statut système"],
  },
  {
    title: "Légal",
    links: ["CGU", "Politique vie privée", "Mentions légales"],
  },
] as const;
