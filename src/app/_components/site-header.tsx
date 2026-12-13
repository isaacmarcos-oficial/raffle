"use client";

import { useState } from "react";
import { Brand } from "./brand";
import { Button } from "@/components/ui/button";

type NavigationLink = {
  label: string;
  href: string;
};

type SiteHeaderProps = {
  context?: "site" | "participant";
};

const navigationLinks: NavigationLink[] = [
  { label: "Início", href: "#inicio" },
  { label: "Ferramentas", href: "#ferramentas" },
  { label: "Campanhas", href: "#campanhas" },
  { label: "Meus títulos", href: "/meus-bilhetes" },
  { label: "Como funciona", href: "#como-funciona" },
];

export function SiteHeader({ context = "site" }: SiteHeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-forest/10 bg-[#f8f8f2]/90 text-forest shadow-sm shadow-forest/5 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 sm:px-8 lg:px-10">
        <Brand />

        <nav aria-label="Navegação principal" className="hidden items-center gap-5 lg:flex xl:gap-7">
          {navigationLinks.map((link) => (
            <a
              className="whitespace-nowrap text-sm font-medium text-forest/75 transition-colors hover:text-forest focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
              href={link.href}
              key={link.href}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden shrink-0 items-center gap-5 lg:flex">
          <a
            className="text-sm font-semibold text-forest/80 transition-colors hover:text-forest focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
            href="/entrar"
          >
            Entrar
          </a>
          <Button
            nativeButton={false}
            className="h-11 rounded-full bg-forest px-5 font-semibold text-[#f8f8f2] shadow-sm transition-colors hover:bg-forest/90"
            render={<a href="/dashboard/create" />}
          >
            Criar campanha
          </Button>
        </div>

        <button
          aria-controls="mobile-navigation"
          aria-expanded={isMenuOpen}
          aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
          className="grid size-11 shrink-0 place-items-center rounded-full border border-forest/15 text-forest transition-colors hover:bg-forest/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest lg:hidden"
          onClick={() => setIsMenuOpen((open) => !open)}
          type="button"
        >
          {isMenuOpen ? (
            <svg aria-hidden="true" className="size-5" fill="none" viewBox="0 0 24 24">
              <path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" />
            </svg>
          ) : (
            <svg aria-hidden="true" className="size-5" fill="none" viewBox="0 0 24 24">
              <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" />
            </svg>
          )}
        </button>
      </div>

      {isMenuOpen && (
        <nav
          aria-label="Navegação móvel"
          className="border-t border-forest/10 px-5 pb-5 pt-3 sm:px-8 lg:hidden"
          id="mobile-navigation"
        >
          <div className="mx-auto flex max-w-7xl flex-col">
            {navigationLinks.map((link) => (
              <a
                className="rounded-lg px-3 py-3 text-base font-medium text-forest/80 transition-colors hover:bg-forest/5 hover:text-forest focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-forest"
                href={link.href}
                key={link.href}
                onClick={closeMenu}
              >
                {link.label}
              </a>
            ))}
            <div className="mt-3 flex flex-col gap-3 border-t border-forest/10 pt-4">
              {context === "participant" ? (
                <a className="inline-flex h-11 items-center justify-center rounded-full bg-forest px-5 text-sm font-semibold text-[#f8f8f2] shadow-sm transition-colors hover:bg-forest/90" href="/#campanhas">
                  Explorar campanhas
                </a>
              ) : (
                <>
                  <a
                    className="rounded-lg px-3 py-2 text-base font-semibold text-forest/80 transition-colors hover:bg-forest/5 hover:text-forest focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-forest"
                    href="/entrar"
                    onClick={closeMenu}
                  >
                    Entrar
                  </a>
                  <Button
                    className="h-11 w-full rounded-full bg-forest px-5 font-semibold text-[#f8f8f2] shadow-sm transition-colors hover:bg-forest/90"
                    onClick={closeMenu}
                    render={<a href="/dashboard/create" />}
                  >
                    Criar campanha
                  </Button>
                </>
              )}
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
