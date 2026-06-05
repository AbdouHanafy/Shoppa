import {
  BarChart3,
  CreditCard,
  Headphones,
  LayoutTemplate,
  Smartphone,
  Sparkles,
  Truck,
  WalletCards,
  Zap,
  type LucideIcon,
} from "lucide-react";

export type IconCard = {
  icon: LucideIcon;
  title: string;
  text: string;
};

export const partners = ["Konnect", "Paymee", "Aramex", "Topnet", "TEDX"];

export const dashboardMetrics = [
  ["Commandes", "312"],
  ["Livrées", "84%"],
  ["Panier", "59 TND"],
];

export const chartBars = [38, 58, 44, 72, 64, 88, 76];

export const features: IconCard[] = [
  {
    icon: Zap,
    title: "Ultra rapide",
    text: "Boutique en ligne en 10 minutes, sans code ni configuration lourde.",
  },
  {
    icon: CreditCard,
    title: "Paiement TN",
    text: "Konnect, Paymee et cash à la livraison connectés au tunnel d'achat.",
  },
  {
    icon: Truck,
    title: "Livraison",
    text: "Aramex, TEDX et livreurs locaux pour couvrir les commandes.",
  },
  {
    icon: LayoutTemplate,
    title: "Templates pro",
    text: "Des designs personnalisables pour mode, beauté, services et alimentaire.",
  },
  {
    icon: BarChart3,
    title: "Dashboard",
    text: "Commandes, produits, statistiques et analytics dans un espace clair.",
  },
  {
    icon: Smartphone,
    title: "Mobile ready",
    text: "Chaque boutique reste rapide, responsive et lisible sur mobile.",
  },
];

export const trustCards: IconCard[] = [
  {
    icon: Headphones,
    title: "Support 7/7",
    text: "Une équipe disponible de 09:00 à minuit pour garder ta boutique active.",
  },
  {
    icon: WalletCards,
    title: "Gratuit jusqu'à 10 000 TND",
    text: "Lance, teste et valide ton marché avant de payer une commission.",
  },
  {
    icon: Sparkles,
    title: "Meta Ads accompagné",
    text: "Des conseils pratiques pour améliorer tes campagnes Facebook et Instagram.",
  },
];

export const operations = [
  "Système avancé de gestion des commandes",
  "Relance des paniers et clients intéressés",
  "Thèmes boutique mis à jour régulièrement",
  "Rapports et statistiques en temps réel",
  "Protection sécurisée des données clients",
  "Intégrations livraison et paiement tunisien",
];

export const steps = [
  ["01", "Ouvre ton compte", "Processus simple pour commencer rapidement."],
  ["02", "Conçois ta boutique", "Choisis un thème et adapte-le à ta marque."],
  ["03", "Ajoute tes produits", "Organise inventaire, prix, images et statuts."],
  ["04", "Analyse tes ventes", "Suis revenus, commandes et performances."],
];

export const mobileHighlights = [
  "Gestion complète à tout moment",
  "Notifications en temps réel",
  "Interface simple pour les marchands",
];

export const mobileEvents = [
  "Nouvelle commande #1042",
  "Livraison confirmée",
  "Paiement reçu",
];

export const templates = ["Moderne", "Classique", "Bold"];

export const deliveryBenefits = [
  "Suivi en temps réel",
  "Gain de temps",
  "Précision accrue",
  "Transporteurs locaux",
];

export const faqs = [
  {
    question: "Dois-je payer pour commencer ?",
    answer:
      "Non. Shoppa est pensé pour te laisser lancer une boutique et valider tes premières ventes avant de passer à une formule payante.",
  },
  {
    question: "Est-ce adapté au paiement à la livraison ?",
    answer:
      "Oui. Le COD, Konnect et Paymee sont prévus dans la stack pour couvrir les habitudes d'achat en Tunisie.",
  },
  {
    question: "Puis-je gérer mes livraisons depuis le dashboard ?",
    answer:
      "Oui. L'objectif est de centraliser commandes, statuts, clients et transporteurs au même endroit.",
  },
];
