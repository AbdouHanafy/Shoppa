import { PlaceholderPage } from "@/components/layout/placeholder-page";

export default function EditProductPage({ params }: { params: { id: string } }) {
  return <PlaceholderPage title={`Produit ${params.id}`} description="Formulaire d'édition produit." />;
}
