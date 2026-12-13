export type DashboardPage = "overview" | "lotteries";
export type DashboardModuleId = "raffles" | "bingo" | "draws" | "lotteries" | "secret-friend";
type DashboardIconId = "overview" | DashboardModuleId;

type DashboardModule = {
  id: DashboardModuleId;
  label: string;
  description: string;
  submenus: string[];
  openByDefault?: boolean;
};

export const dashboardModules: DashboardModule[] = [
  {
    id: "raffles",
    label: "Rifas",
    description: "Crie campanhas, acompanhe participantes e organize os resultados.",
    submenus: ["Minhas rifas", "Criar rifa", "Participantes", "Sorteios e resultados"],
    openByDefault: true,
  },
  {
    id: "bingo",
    label: "Bingo",
    description: "Prepare cartelas e organize partidas presenciais ou ao vivo.",
    submenus: ["Meus bingos", "Criar bingo", "Cartelas", "Salas ao vivo", "Resultados"],
    openByDefault: true,
  },
  {
    id: "draws",
    label: "Sorteios",
    description: "Organize sorteios entre nomes, listas e participantes.",
    submenus: ["Meus sorteios", "Criar sorteio", "Listas conectadas"],
  },
  {
    id: "lotteries",
    label: "Loterias",
    description: "Consulte resultados recentes e faixas de premiação das Loterias CAIXA.",
    submenus: ["Resultados", "Meus jogos"],
    openByDefault: true,
  },
  {
    id: "secret-friend",
    label: "Amigo secreto",
    description: "Monte eventos e defina as regras para cada grupo.",
    submenus: ["Meus eventos", "Participantes", "Restrições", "Realizar sorteio"],
  },
];

function DashboardIcon({ name, className = "size-5" }: { name: DashboardIconId; className?: string }) {
  return (
    <svg aria-hidden="true" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      {name === "overview" ? <><rect x="3.5" y="3.5" width="7" height="7" rx="1.4" /><rect x="13.5" y="3.5" width="7" height="7" rx="1.4" /><rect x="3.5" y="13.5" width="7" height="7" rx="1.4" /><rect x="13.5" y="13.5" width="7" height="7" rx="1.4" /></> : null}
      {name === "raffles" ? <><path d="M4 8.2A2.2 2.2 0 0 0 6.2 6h11.6A2.2 2.2 0 0 0 20 8.2v1.4a2.8 2.8 0 0 0 0 5.6v1.4a2.2 2.2 0 0 0-2.2 2.2H6.2A2.2 2.2 0 0 0 4 16.6v-1.4a2.8 2.8 0 0 0 0-5.6V8.2Z" /><path d="M9 9.5v1.2m0 2.6v1.2m0 2.6v.2" /></> : null}
      {name === "bingo" ? <><rect x="3.5" y="3.5" width="17" height="17" rx="3" /><path d="M3.5 9.2h17M3.5 14.8h17M9.2 3.5v17m5.6-17v17" /><circle cx="6.3" cy="6.3" r=".5" fill="currentColor" /><circle cx="17.7" cy="17.7" r=".5" fill="currentColor" /></> : null}
      {name === "draws" ? <><path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" /><path d="m19 15 .9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15Z" /></> : null}
      {name === "lotteries" ? <><path d="M4 19V5m0 14h16" /><path d="m7 15 4-4 3 2 5-6" /><path d="M16 7h3v3" /></> : null}
      {name === "secret-friend" ? <><path d="M20 12v8H4v-8" /><path d="M2.5 7.5h19v4h-19zM12 7.5v12" /><path d="M12 7.5H8.7A2.2 2.2 0 1 1 11 5.3c.6.8 1 2.2 1 2.2Zm0 0h3.3A2.2 2.2 0 1 0 13 5.3c-.6.8-1 2.2-1 2.2Z" /></> : null}
    </svg>
  );
}

function NavigationItem({ href, label, active }: { href: string; label: string; active: boolean }) {
  return (
    <a
      aria-current={active ? "page" : undefined}
      className={`flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-semibold transition ${active ? "bg-forest text-white shadow-sm" : "text-forest/75 hover:bg-green-soft hover:text-forest"}`}
      href={href}
    >
      <DashboardIcon name="overview" className="size-4.5" />
      <span>{label}</span>
    </a>
  );
}

export function DashboardNavigation({ activePage }: { activePage: DashboardPage }) {
  return (
    <nav aria-label="Navegação do painel" className="grid gap-1">
      <NavigationItem href="/dashboard" label="Visão geral" active={activePage === "overview"} />

      <p className="mb-1 mt-7 px-3 text-[10px] font-extrabold uppercase tracking-[0.17em] text-forest/45">Módulos</p>
      {dashboardModules.map((module) => (
        <details className="group rounded-xl" key={module.id} open={module.openByDefault}>
          <summary className="flex min-h-11 cursor-pointer list-none items-center gap-3 rounded-xl px-3 text-sm font-semibold text-forest/75 outline-none transition hover:bg-green-soft hover:text-forest focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden">
            <DashboardIcon name={module.id} className="size-4.5" />
            <span className="flex-1">{module.label}</span>
            <svg aria-hidden="true" className="size-4 transition-transform group-open:rotate-180" fill="none" viewBox="0 0 20 20" stroke="currentColor" strokeWidth="1.8"><path d="m5 7.5 5 5 5-5" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </summary>
          <ul className="ml-5 mt-1 grid gap-1 border-l border-forest/10 pl-3">
            {module.submenus.map((submenu) => (
              <li key={submenu}>
                {module.id === "lotteries" && submenu === "Resultados" ? (
                  <a aria-current={activePage === "lotteries" ? "page" : undefined} className={`flex min-h-9 items-center justify-between gap-2 rounded-lg px-2 text-xs font-semibold transition ${activePage === "lotteries" ? "bg-green-soft text-forest" : "text-forest/70 hover:bg-green-soft hover:text-forest"}`} href="/ferramentas/loterias">
                    <span>{submenu}</span>
                    <span className="shrink-0 rounded-full bg-white px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-forest/55">Novo</span>
                  </a>
                ) : (
                  <span aria-disabled="true" className="flex min-h-9 items-center justify-between gap-2 rounded-lg px-2 text-xs font-medium text-forest/55" title="Disponível em breve">
                    <span>{submenu}</span>
                    <span className="shrink-0 rounded-full bg-white px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-forest/50">Em breve</span>
                  </span>
                )}
              </li>
            ))}
          </ul>
        </details>
      ))}
    </nav>
  );
}

export function DashboardModuleIcon({ name, className }: { name: DashboardModuleId; className?: string }) {
  return <DashboardIcon name={name} className={className} />;
}
