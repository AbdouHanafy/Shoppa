export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <main className="min-h-screen bg-ink-100 text-dark">
      <div className="grid min-h-screen lg:grid-cols-[260px_1fr]">
        <aside className="hidden border-r border-black/10 bg-white p-6 lg:block">
          <h1 className="font-display text-2xl font-extrabold">Shoppa</h1>
          <p className="mt-2 text-sm text-ink-600">Dashboard marchand</p>
        </aside>
        <section className="p-6 lg:p-10">{children}</section>
      </div>
    </main>
  );
}
