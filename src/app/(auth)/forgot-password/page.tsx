import Alert from "@/components/ui/alert";
import { resetPassword } from "../actions";

type ForgotPasswordPageProps = {
  searchParams: {
    error?: string;
  };
};

export default function ForgotPasswordPage({ searchParams }: ForgotPasswordPageProps) {
  return (
    <div className="space-y-6">
      <p className="badge">Mot de passe</p>
      <div>
        <h1 className="font-display text-3xl font-extrabold">Réinitialiser mon mot de passe</h1>
        <p className="mt-3 text-ink-600">Entre ton email pour recevoir un lien de récupération.</p>
      </div>

      <Alert type="error" message={searchParams.error} />

      <form action={resetPassword} className="grid gap-4">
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
        <button className="button button-primary min-h-12" type="submit">
          Envoyer le lien
        </button>
      </form>

      <a className="text-sm font-bold text-primary hover:text-primary-hover" href="/login">
        Retour à la connexion
      </a>
    </div>
  );
}
