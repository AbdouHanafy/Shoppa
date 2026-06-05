import { PlaceholderPage } from "@/components/layout/placeholder-page";

export default function BlogArticlePage({ params }: { params: { slug: string } }) {
  return (
    <PlaceholderPage
      title={params.slug}
      description="Article de blog Shoppa. Le contenu dynamique sera connecté plus tard."
    />
  );
}
