import Image from "next/image";
import { APP_CONFIG } from "@/constants/config";

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <main className="min-h-screen bg-primary-light px-6 py-10">
      <div className="mx-auto flex w-full max-w-md flex-col items-center">
        <a href="/" aria-label="Shoppa accueil">
          <Image src={APP_CONFIG.logo} alt={APP_CONFIG.name} width={260} height={86} className="h-16 w-auto" />
        </a>
        <div className="mt-10 w-full rounded-xl border border-primary-border bg-white p-8 shadow-xl shadow-primary/10">
          {children}
        </div>
      </div>
    </main>
  );
}
