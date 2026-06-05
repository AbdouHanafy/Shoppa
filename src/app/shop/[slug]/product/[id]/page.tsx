import { PlaceholderPage } from "@/components/layout/placeholder-page";

export default function PublicProductPage({ params }: { params: { id: string } }) {
  return <PlaceholderPage title={`Produit ${params.id}`} description="Page produit publique." />;
}
