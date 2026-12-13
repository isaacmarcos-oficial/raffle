"use client";
import { useEffect, useState } from "react";
import { Brand } from "./brand";

type FooterLink = {
  label: string;
  href: string;
};

type FooterLinkGroup = {
  heading: string;
  links: FooterLink[];
};

type SiteFooterProps = {
  context?: "site" | "participant";
};

const footerLinkGroups: FooterLinkGroup[] = [
  {
    heading: "EXPLORAR",
    links: [
      { label: "Campanhas", href: "#campanhas" },
      { label: "Meus bilhetes", href: "/meus-bilhetes" },
    ],
  },
  {
    heading: "PARA ORGANIZADORES",
    links: [
      { label: "Criar uma campanha", href: "/dashboard/create" },
      { label: "Como funciona", href: "#como-funciona" },
    ],
  },
  {
    heading: "AJUDA E INFORMAÇÕES",
    links: [
      { label: "IGNIS HUB", href: "https://ignishub.com.br/" },
      { label: "Termos de serviço", href: "/terms-service" },
      { label: "Política de privacidade", href: "/policy-privacy" },
    ],
  },
];

export function SiteFooter({ context = "site" }: SiteFooterProps) {
  const [year, setYear] = useState<string | null>(null);
  const visibleLinkGroups = context === "participant"
    ? footerLinkGroups.filter((group) => group.heading !== "PARA ORGANIZADORES")
    : footerLinkGroups;

  useEffect(() => {
    setYear(new Date().getFullYear().toString());
  }, []);

  return (
    <footer className="bg-forest text-background">
      <div className="mx-auto max-w-7xl px-6 py-12 sm:px-8 sm:py-14 lg:px-10">
        <div className="grid gap-10 border-b border-background/15 pb-10 md:grid-cols-[1.2fr_2fr] md:gap-12">
          <div className="max-w-xs">
            <Brand inverse />
            <p className="mt-4 text-sm leading-6 text-background/70">
              Rifas e sorteios com um pouco mais de clareza.
            </p>
          </div>

          <nav
            aria-label="Links do rodapé"
            className="grid grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-6"
          >
            {visibleLinkGroups.map((group) => (
              <div key={group.heading}>
                <h2 className="text-[0.65rem] font-bold uppercase tracking-[0.14em] text-green">
                  {group.heading}
                </h2>
                <ul className="mt-4 list-none space-y-3 p-0">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <a
                        className="text-sm text-background/75 transition-colors hover:text-background focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green"
                        href={link.href}
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="flex flex-col gap-4 pt-6 text-xs text-background/65 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year ?? "…"} Raffle · Uma experiência IGNIS HUB</p>
          <a
            className="inline-flex items-center gap-2 font-semibold text-background transition-colors hover:text-green focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green"
            href="#inicio"
          >
            Voltar ao início <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
