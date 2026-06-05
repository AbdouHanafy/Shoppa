"use client";

import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { APP_CONFIG, NAV_ITEMS } from "@/constants/config";

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-open", menuOpen);
    return () => document.body.classList.remove("menu-open");
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={`fixed left-0 top-0 z-50 w-full border-b border-black/10 bg-white/90 backdrop-blur-xl transition-shadow ${
        scrolled ? "shadow-2xl" : ""
      }`}
    >
      <nav className="container-page flex min-h-[88px] items-center justify-between gap-7" aria-label="Navigation principale">
        <a className="inline-flex items-center" href="/" aria-label="Shoppa accueil">
          <Image
            className="h-16 w-auto object-contain"
            src={APP_CONFIG.logo}
            alt={APP_CONFIG.name}
            width={300}
            height={100}
            priority
          />
        </a>

        <button
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-black/15 text-dark lg:hidden"
          type="button"
          aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((value) => !value)}
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>

        <div
          className={`fixed inset-x-0 top-[88px] grid gap-5 border-b border-black/10 bg-white px-6 py-7 text-sm font-bold text-ink-600 transition-transform lg:static lg:flex lg:translate-y-0 lg:items-center lg:border-0 lg:bg-transparent lg:p-0 ${
            menuOpen ? "translate-y-0" : "-translate-y-[130%]"
          }`}
        >
          {NAV_ITEMS.map((item) => (
            <a key={item.href} className="hover:text-primary" href={item.href} onClick={closeMenu}>
              {item.label}
            </a>
          ))}
          <div className="grid gap-3 lg:flex">
            <a className="button button-secondary" href="/login" onClick={closeMenu}>
              Se connecter
            </a>
            <a className="button button-primary" href="/register" onClick={closeMenu}>
              Créer ma boutique
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
}
