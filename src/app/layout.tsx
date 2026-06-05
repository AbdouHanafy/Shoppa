import type { Metadata } from "next";
import { APP_CONFIG } from "@/constants/config";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(APP_CONFIG.url),
  title: `${APP_CONFIG.name} - Plateforme e-commerce tunisienne`,
  description:
    "Crée, personnalise et lance ta boutique en ligne en quelques clics avec paiement tunisien intégré.",
  openGraph: {
    title: `${APP_CONFIG.name} - Plateforme e-commerce tunisienne`,
    description:
      "Crée, personnalise et lance ta boutique en ligne en quelques clics avec paiement tunisien intégré.",
    images: [APP_CONFIG.socialImage],
  },
  twitter: {
    card: "summary_large_image",
    title: `${APP_CONFIG.name} - Plateforme e-commerce tunisienne`,
    description:
      "Crée, personnalise et lance ta boutique en ligne en quelques clics avec paiement tunisien intégré.",
    images: [APP_CONFIG.socialImage],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
