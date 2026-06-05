import { PlaceholderPage } from "@/components/layout/placeholder-page";

export default function PublicShopPage({ params }: { params: { slug: string } }) {
  return <PlaceholderPage title={params.slug} description="Accueil boutique publique rendu par template." />;
}
