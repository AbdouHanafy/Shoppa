import Alert from "@/components/ui/alert";
import { signIn } from "../actions";

type LoginPageProps = {
  searchParams: {
    error?: string;
    message?: string;
  };
};

export default function LoginPage({ searchParams }: LoginPageProps) {
  return (
    <div className="space-y-6">
      <p className="badge">Connexion</p>
      <div>
        <h1 className="font-display text-3xl font-extrabold">Se connecter</h1>
        <p className="mt-3 text-ink-600">Accède à ton dashboard marchand Shoppa.</p>
      </div>

      <Alert type="error" message={searchParams.error} />
      <Alert message={searchParams.message} />

      <form action={signIn} className="grid gap-4">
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
            autoComplete="current-password"
            required
          />
        </label>
        <button className="button button-primary min-h-12" type="submit">
          Se connecter
        </button>
      </form>

      <div className="flex flex-wrap justify-between gap-3 text-sm font-bold">
        <a className="text-primary hover:text-primary-hover" href="/forgot-password">
          Mot de passe oublié ?
        </a>
        <a className="text-primary hover:text-primary-hover" href="/register">
          Créer un compte
        </a>
      </div>
    </div>
  );
}
