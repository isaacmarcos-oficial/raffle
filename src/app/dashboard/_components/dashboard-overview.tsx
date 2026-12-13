"use client"
import { DashboardModuleIcon, dashboardModules } from "./dashboard-navigation";
import { DashboardShell } from "./dashboard-shell";
import { auth } from "@/lib/auth";

const upcomingMetrics = ["Rifas ativas", "Bingos em andamento", "Títulos", "Participações"];

type DashboardOverviewProps = {
  session: NonNullable<
    Awaited<ReturnType<typeof auth.api.getSession>>
  >;
};

export function DashboardOverview({ session }: DashboardOverviewProps) {
  const user = session.user

  return (
    <DashboardShell activePage="overview">
      <div className="grid gap-8">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <a href="/" className="text-xs font-semibold text-forest/55 hover:text-forest">Início</a>
              <span aria-hidden="true" className="text-xs text-forest/35">/</span>
              <span className="text-xs font-semibold text-forest">Dashboard</span>
            </div>
            <pre>
            </pre>
            <p className="mb-2 inline-flex items-center gap-2 rounded-full bg-green-soft px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.14em] text-forest"><span className="size-1.5 rounded-full bg-forest" aria-hidden="true" />Painel do organizador</p>
            <h1 className="font-heading text-3xl font-extrabold tracking-tight text-forest sm:text-4xl">Dashboard</h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">{user?.name}, Seu espaço para organizar rifas, bingos, sorteios e outras campanhas.</p>
          </div>
          <a href="/#ferramentas" className="inline-flex min-h-11 items-center justify-center gap-2 self-start rounded-full bg-forest px-5 text-sm font-bold text-white transition hover:bg-forest-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:self-auto">
            Explorar ferramentas <span aria-hidden="true">↗</span>
          </a>
        </div>

        <section aria-label="Indicadores do painel" className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {upcomingMetrics.map((metric) => (
            <article className="rounded-2xl border border-forest/8 bg-white p-5 shadow-sm shadow-forest/5" key={metric}>
              <div className="flex items-start justify-between gap-3">
                <h2 className="text-sm font-bold text-forest">{metric}</h2>
                <span className="rounded-full bg-[#f1f4ef] px-2 py-1 text-[9px] font-extrabold uppercase tracking-wide text-forest/55">Em breve</span>
              </div>
              <p className="mt-4 font-heading text-2xl font-extrabold tracking-tight text-forest/20">—</p>
              <p className="mt-1 text-[11px] leading-5 text-muted-foreground">Indicador disponível quando o painel estiver conectado.</p>
            </article>
          ))}
        </section>

        <section aria-labelledby="modules-heading" className="grid gap-4">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-forest/50">Organize por área</p>
              <h2 id="modules-heading" className="mt-1 font-heading text-2xl font-extrabold tracking-tight text-forest">Seus módulos</h2>
            </div>
            <span className="text-xs font-medium text-muted-foreground">A estrutura está pronta para crescer.</span>
          </div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {dashboardModules.map((module) => {
              const isAvailable = module.id === "lotteries";
              return (
                <article className="flex h-full flex-col rounded-3xl border border-forest/8 bg-white p-5 shadow-sm shadow-forest/5 sm:p-6" key={module.id}>
                  <div className="flex items-start justify-between gap-3">
                    <div className="grid size-11 place-items-center rounded-2xl bg-green-soft text-forest">
                      <DashboardModuleIcon name={module.id} className="size-5" />
                    </div>
                    <span className={`rounded-full px-2.5 py-1 text-[9px] font-extrabold uppercase tracking-wide ${isAvailable ? "bg-green-soft text-forest" : "bg-[#f1f4ef] text-forest/55"}`}>{isAvailable ? "Disponível" : "Em breve"}</span>
                  </div>
                  <h3 className="mt-4 font-heading text-lg font-extrabold text-forest">{module.label}</h3>
                  <p className="mt-1 min-h-10 text-sm leading-5 text-muted-foreground">{module.description}</p>
                  <div className="mt-4 border-t border-forest/8 pt-4">
                    <p className="mb-2 text-[10px] font-extrabold uppercase tracking-[0.13em] text-forest/45">Submenu</p>
                    <ul className="flex flex-wrap gap-2">
                      {module.submenus.map((submenu) => (
                        <li key={submenu}>
                          {isAvailable && submenu === "Resultados" ? (
                            <a className="inline-flex items-center gap-1.5 rounded-full border border-forest/15 bg-green-soft px-2.5 py-1.5 text-[11px] font-bold text-forest transition hover:bg-green" href="/ferramentas/loterias">
                              {submenu}<span aria-hidden="true">↗</span>
                            </a>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-forest/10 bg-paper px-2.5 py-1.5 text-[11px] font-semibold text-forest/65">
                              <span>{submenu}</span>
                              <span className="rounded-full bg-white px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wide text-forest/45">Em breve</span>
                            </span>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <aside className="flex flex-col gap-4 rounded-3xl bg-forest p-6 text-white sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="max-w-2xl">
            <p className="text-[10px] font-extrabold uppercase tracking-[0.15em] text-green">Prévia do painel</p>
            <h2 className="mt-2 font-heading text-xl font-extrabold">Os módulos de gestão estão sendo preparados.</h2>
            <p className="mt-2 text-sm leading-6 text-white/75">Esta versão apresenta a navegação e a estrutura. Os indicadores e as ações de criação ainda não estão conectados a uma conta.</p>
          </div>
          <a href="/#campanhas" className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-full bg-green px-5 text-sm font-extrabold text-forest transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green">Ver campanhas <span className="ml-2" aria-hidden="true">↗</span></a>
        </aside>
      </div>
    </DashboardShell>
  );
}
