export const TEMPLATES = [
  {
    id: "modern",
    name: "Moderne",
    description: "Clean, minimaliste, fonctionne pour tout type de boutique",
    preview: "/images/templates/modern-preview.png",
    popular: true,
  },
  {
    id: "classic",
    name: "Classique",
    description: "Sobre et professionnel, idéal pour les marques établies",
    preview: "/images/templates/classic-preview.png",
    popular: false,
  },
  {
    id: "bold",
    name: "Bold",
    description: "Fort et impactant, parfait pour la mode et les tendances",
    preview: "/images/templates/bold-preview.png",
    popular: false,
  },
] as const;

export type TemplateId = (typeof TEMPLATES)[number]["id"];
