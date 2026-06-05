"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

function encodedRedirect(path: string, params: Record<string, string>) {
  const searchParams = new URLSearchParams(params);
  redirect(`${path}?${searchParams.toString()}`);
}

function getAppUrl() {
  return process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
}

function assertSupabaseEnv() {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    encodedRedirect("/login", {
      error: "Supabase n'est pas encore configuré. Remplis .env.local avant de tester l'auth.",
    });
  }
}

export async function signIn(formData: FormData) {
  assertSupabaseEnv();

  const email = String(formData.get("email") || "").trim();
  const password = String(formData.get("password") || "");

  if (!email || !password) {
    encodedRedirect("/login", { error: "Email et mot de passe sont requis." });
  }

  const supabase = createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    encodedRedirect("/login", { error: error.message });
  }

  redirect("/dashboard");
}

export async function signUp(formData: FormData) {
  assertSupabaseEnv();

  const email = String(formData.get("email") || "").trim();
  const password = String(formData.get("password") || "");
  const fullName = String(formData.get("fullName") || "").trim();

  if (!email || !password || !fullName) {
    encodedRedirect("/register", { error: "Nom, email et mot de passe sont requis." });
  }

  const supabase = createClient();
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { full_name: fullName },
      emailRedirectTo: `${getAppUrl()}/api/auth/callback?next=/onboarding/template`,
    },
  });

  if (error) {
    encodedRedirect("/register", { error: error.message });
  }

  if (!data.session) {
    encodedRedirect("/login", {
      message: "Compte créé. Vérifie ton email pour confirmer l'inscription.",
    });
  }

  redirect("/onboarding/template");
}

export async function resetPassword(formData: FormData) {
  assertSupabaseEnv();

  const email = String(formData.get("email") || "").trim();

  if (!email) {
    encodedRedirect("/forgot-password", { error: "Email requis." });
  }

  const supabase = createClient();
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${getAppUrl()}/api/auth/callback?next=/dashboard`,
  });

  if (error) {
    encodedRedirect("/forgot-password", { error: error.message });
  }

  encodedRedirect("/login", {
    message: "Si ce compte existe, un email de réinitialisation a été envoyé.",
  });
}

export async function signOut() {
  const supabase = createClient();
  await supabase.auth.signOut();
  redirect("/login");
}
