import Alert from "@/components/ui/alert";
import { signUp } from "../actions";

type RegisterPageProps = {
  searchParams: {
    error?: string;
  };
};

export default function RegisterPage({ searchParams }: RegisterPageProps) {
  return (
    <div className="space-y-6">
      <p className="badge">Inscription</p>
      <div>
        <h1 className="font-display text-3xl font-extrabold">Créer ma boutique</h1>
        <p className="mt-3 text-ink-600">Crée ton compte marchand et commence le tunnel de lancement.</p>
      </div>

      <Alert type="error" message={searchParams.error} />

      <form action={signUp} className="grid gap-4">
        <label className="grid gap-2 text-sm font-bold text-ink-800">
          Nom complet
          <input
            className="rounded-lg border border-black/10 px-4 py-3 outline-primary"
            name="fullName"
            type="text"
            autoComplete="name"
            required
          />
        </label>
        <label className="grid gap-2 text-sm font-bold text-ink-800">
          Email
          <input
            className="rounded-lg border border-black/10 px-4 py-3 outline-primary"
            name="email"
            type="email"
            autoComplete="email"
            required
          />
        </label>
        <label className="grid gap-2 text-sm font-bold text-ink-800">
          Mot de passe
          <input
            className="rounded-lg border border-black/10 px-4 py-3 outline-primary"
            name="password"
            type="password"
            autoComplete="new-password"
            minLength={8}
            required
          />
        </label>
        <button className="button button-primary min-h-12" type="submit">
          Créer mon compte
        </button>
      </form>

      <p className="text-sm font-bold text-ink-600">
        Déjà inscrit ?{" "}
        <a className="text-primary hover:text-primary-hover" href="/login">
          Se connecter
        </a>
      </p>
    </div>
  );
}
