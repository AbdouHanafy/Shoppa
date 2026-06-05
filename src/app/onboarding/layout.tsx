export default function OnboardingLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <main className="min-h-screen bg-white px-6 py-10">
      <div className="container-page">
        <div className="mb-8 h-2 rounded-full bg-primary-light">
          <div className="h-full w-1/4 rounded-full bg-primary" />
        </div>
        {children}
      </div>
    </main>
  );
}
