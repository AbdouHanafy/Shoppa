import { PlaceholderPage } from "@/components/layout/placeholder-page";

export default function OrderDetailPage({ params }: { params: { id: string } }) {
  return <PlaceholderPage title={`Commande ${params.id}`} description="Détail commande, paiement, client et statut." />;
}
