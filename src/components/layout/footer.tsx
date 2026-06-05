import Image from "next/image";
import { APP_CONFIG, FOOTER_GROUPS } from "@/constants/config";

export function Footer() {
  return (
    <footer className="border-t border-black/10 bg-white py-14 text-ink-600" id="blog">
      <div className="container-page grid gap-9 md:grid-cols-2 lg:grid-cols-[1.5fr_repeat(3,1fr)]">
        <div>
          <a className="inline-flex items-center" href="/" aria-label="Shoppa accueil">
            <Image
              className="h-20 w-auto object-contain"
              src={APP_CONFIG.logo}
              alt={APP_CONFIG.name}
              width={360}
              height={120}
            />
          </a>
          <p className="mt-4 max-w-sm leading-7">La plateforme e-commerce la plus rapide de Tunisie.</p>
          <p className="mt-4 leading-7">
            {APP_CONFIG.contactEmail} · {APP_CONFIG.contactPhone}
          </p>
        </div>

        {FOOTER_GROUPS.map((group) => (
          <FooterLinks key={group.title} title={group.title} links={group.links} />
        ))}
      </div>
      <p className="container-page mt-9 border-t border-black/10 pt-6">© 2026 Shoppa. Fait avec énergie en Tunisie.</p>
    </footer>
  );
}

function FooterLinks({ title, links }: { title: string; links: readonly string[] }) {
  return (
    <div>
      <h2 className="font-display text-base text-dark">{title}</h2>
      <div className="mt-4 grid gap-2">
        {links.map((link) => (
          <a key={link} className="leading-7 hover:text-primary" href="#">
            {link}
          </a>
        ))}
      </div>
    </div>
  );
}
