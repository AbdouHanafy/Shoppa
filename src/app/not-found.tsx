import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-dark px-6 text-center text-white">
      <div>
        <p className="font-black text-yellow-shoppa">404</p>
        <h1 className="mt-4 font-display text-4xl font-extrabold">Page introuvable</h1>
        <p className="mt-4 text-white/70">Cette page Shoppa n&apos;est pas encore disponible.</p>
        <Link className="button button-primary mt-8" href="/">
          Retour à l&apos;accueil
        </Link>
      </div>
    </main>
  );
}
