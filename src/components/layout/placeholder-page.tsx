type PlaceholderPageProps = {
  eyebrow?: string;
  title: string;
  description: string;
};

export function PlaceholderPage({ eyebrow = "Shoppa", title, description }: PlaceholderPageProps) {
  return (
    <main className="min-h-screen bg-white px-6 py-32 text-dark">
      <div className="container-page">
        <p className="badge">{eyebrow}</p>
        <h1 className="mt-5 max-w-3xl font-display text-5xl font-extrabold leading-tight">{title}</h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-ink-600">{description}</p>
      </div>
    </main>
  );
}
